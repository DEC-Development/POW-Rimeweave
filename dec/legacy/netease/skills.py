# -*- coding: utf-8 -*-
"""网易 1.19.50 的 Python 物品回调。该宿主不能运行 Rimeweave 的 JS 模块。"""
import random
import math
import json
from .story import PAGES
from .quests import QUESTS
from .cooldowns import EQUIPMENT, COOLDOWNS
from .nuke import RINGS
import mod.server.extraServerApi as api


class Skills(object):
    def __init__(self, system):
        self.factory = api.GetEngineCompFactory()
        level = api.GetLevelId()
        self.command = self.factory.CreateCommand(level)
        self.game = self.factory.CreateGame(level)
        self.projectiles = self.factory.CreateProjectile(level)
        self.scores = self.factory.CreateScoreboard(level)
        self.pos = api.GetMinecraftEnum().ItemPosType.INVENTORY
        self.creative = api.GetMinecraftEnum().GameType.Creative
        self.clocks = {}
        self.ready_at = {}
        self.pulses = {}
        self.hands = {}
        self.ring_until = {}
        self.second_shot = {}
        self.nuke_pending = {}
        self.nuke_jobs = []
        self.tick = 0
        for key in ("magicpoint", "maxmagic", "magicgain", "skill_count","unknow_book"):
            self.command.SetCommand("/scoreboard objectives add " + key + " dummy")
        for name, callback in (("ServerItemTryUseEvent", self.use),
                               ("ItemReleaseUsingServerEvent", self.release),
                               ("PlayerEatFoodServerEvent", self.eat),
                               ("PlayerAttackEntityEvent", self.attack),
                               ("AddEntityServerEvent", self.entity_loaded)):
            system.ListenForEvent(api.GetEngineNamespace(), api.GetEngineSystemName(),
                                  name, self, callback)

    def score(self, player, key):
        return self.scores.GetPlayerScore(player, key) or 0

    def update(self):
        self.tick += 1
        self.update_nukes()
        active = set(api.GetPlayerList())
        for old in set(self.ready_at) - active:
            del self.ready_at[old]
        for old in set(self.clocks) - active:
            del self.clocks[old]
            self.hands.pop(old, None)
            self.ring_until.pop(old, None)
            self.second_shot.pop(old, None)
        for player in active:
            if player not in self.clocks:
                if not self.score(player, "maxmagic"):
                    for key, value in (("magicpoint", 20), ("maxmagic", 20),
                                       ("magicgain", 0), ("skill_count", 0)):
                        self.command.SetCommand("/scoreboard players set @s %s %d" % (key, value), player)
                    self.command.SetCommand("/tag @s add hpl1", player)
                self.clocks[player] = (60, 0, self.score(player, "magicpoint"))
            comp = self.factory.CreateItem(player)
            index = comp.GetSelectSlotId()
            stack = comp.GetPlayerItem(self.pos, index, False) or {}
            held = (index, stack.get("newItemName") or stack.get("itemName"))
            if self.hands.get(player, held) != held:
                self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.hands[player] = held
            if player in self.second_shot and self.tick >= self.second_shot[player]:
                self.projectiles.CreateProjectileEntity(player, "dec:stream_energy_ball", {"power": 0.8})
                del self.second_shot[player]
            if self.tick % 20 == 0:
                self.totems(player)
                self.reduce_cooldowns(player, comp)
            gap, elapsed, old = self.clocks[player]
            mana = self.score(player, "magicpoint")
            if mana < self.score(player, "maxmagic"):
                if gap <= 0:
                    self.command.SetCommand("/scoreboard players add @s magicpoint 1", player)
                    gain = self.score(player, "magicgain")
                    if gain < 1:
                        gain = 10 * 1.05 ** (gain - 1) - 9
                    gap = 60 * (1 / (1.009 + 0.001 * gain)) ** elapsed
                else:
                    gap -= 1
                elapsed += 1
            else:
                gap, elapsed = 60, 0
            self.clocks[player] = (gap, 0 if old > mana else elapsed, mana)


        for key in list(self.pulses):
            player, tag = key
            if player not in active:
                del self.pulses[key]
                continue
            damage, kind, left = self.pulses[key]
            if left % 4 == 0:
                if left:
                    self.pulse(player, tag, damage, kind)
                else:
                    self.command.SetCommand("/tag @s remove " + tag, player)
                    del self.pulses[key]
                    continue
            self.pulses[key] = damage, kind, left - 1

    def pulse(self, player, tag, damage, kind):
        self.command.SetCommand("/damage @e[r=2,tag=!%s,type=!item,type=!armor_stand,type=!painting] %d %s entity @s" % (tag,damage,kind), player)

    def sustain(self, player, tag, damage, kind):
        self.command.SetCommand("/tag @s add " + tag, player)
        self.pulse(player, tag, damage, kind)
        self.pulses[player, tag] = damage, kind, 19

    def dash(self, player, speed):
        x, y, z = api.GetDirFromRot(self.factory.CreateRot(player).GetRot())
        gain = speed / max(0.000001, (x*x+z*z)**0.5)
        self.factory.CreateActorMotion(player).SetPlayerMotion((x*gain, 0, z*gain))

    def wear(self, player, comp, slot, n):
        if self.game.GetPlayerGameType(player) == self.creative:
            return
        remaining = comp.GetItemDurability(self.pos, slot) - n
        if remaining <= 0:
            comp.SetInvItemNum(slot, 0)
        else:
            comp.SetItemDurability(self.pos, slot, remaining)

    def use(self, event):
        self.held(event, "use_")

    def eat(self, event):
        self.held(event, "eat_")

    def attack(self, event):
        self.held(event, "attack_")

    def entity_loaded(self, event):
        if event.get("engineTypeStr") == "dec:nuke":
            self.nuke_pending[event["id"]] = self.tick + 260

    @staticmethod
    def nuke_offsets():
        for ring in RINGS:
            for packed in ring:
                a, b, c = packed & 255, (packed >> 8) & 255, (packed >> 16) & 255
                for y in (b, -b):
                    for x, z in ((a, c), (-a, c), (a, -c), (-a, -c),
                                 (c, a), (-c, a), (c, -a), (-c, -a)):
                        yield (x, y, z)

    def update_nukes(self):
        for entity, due in list(self.nuke_pending.items()):
            if self.tick < due:
                continue
            del self.nuke_pending[entity]
            pos = self.factory.CreatePos(entity).GetFootPos()
            if pos is None:
                continue
            dimension = self.factory.CreateDimension(entity).GetEntityDimensionId()
            center = tuple(int(math.floor(value)) for value in pos)
            self.nuke_jobs.append((dimension, center, self.nuke_offsets()))
        if not self.nuke_jobs:
            return
        blocks = self.factory.CreateBlockInfo(api.GetLevelId())
        for job in list(self.nuke_jobs):
            dimension, center, offsets = job
            for unused in range(128):
                try:
                    x, y, z = next(offsets)
                except StopIteration:
                    self.nuke_jobs.remove(job)
                    break
                pos = (center[0] + x, center[1] + y, center[2] + z)
                try:
                    blocks.SetBlockNew(pos, {"name": "minecraft:air", "aux": 0}, 0, dimension, True)
                except Exception:
                    # 原脚本忽略未加载区块或世界高度之外的坐标。
                    pass

    def use_hunter_book(self, player, comp, slot, target):
        # 目标属于世界，多个玩家共用。只在确认抵达后轮换并发放奖励。
        store = self.factory.CreateExtraData(api.GetLevelId())
        pos = self.factory.CreatePos(player).GetFootPos()
        if pos is None:
            return
        x, _, z = pos
        old = store.GetExtraData("dec_hunter_target")
        if old and (abs(x - old[0]) > 3 or abs(z - old[1]) > 3):
            message = "§a你还没有到达任务地点\n任务地点 %d, %d" % (old[0], old[1])
            self.command.SetCommand("/tellraw @s " + json.dumps({"rawtext": [{"text": message}]}, ensure_ascii=False), player)
            return
        next_target = [int(math.floor(x + 5000 + (random.random() - 0.5) * 2000)),
                       int(math.floor(z + 5000 + (random.random() - 0.5) * 2000))]
        store.SetExtraData("dec_hunter_target", next_target)
        if old:
            self.command.SetCommand('/loot give @s loot "items/hunter_book"', player)
            self.command.SetCommand("/xp %d @s" % (5000 + int(random.random() * 4000)), player)
            self.command.SetCommand('/tellraw @a {"rawtext":[{"text":"§a有人已到达任务地点"}]}', player)
        self.command.SetCommand('/tellraw @a {"rawtext":[{"text":"§a新任务地点已发布"}]}', player)
        self.command.SetCommand('/tellraw @s {"rawtext":[{"text":"§a任务地点 %d, %d"}]}' % tuple(next_target), player)

    def scroll_message(self, player, message):
        text = json.dumps({"rawtext": [{"text": message}]}, ensure_ascii=True)
        self.command.SetCommand("/tellraw @s " + text, player)

    def use_magic_scroll_blue(self, player, comp, slot, target):
        # 任务跟随卷轴移动，不与玩家或快捷栏位置绑定。
        stack = comp.GetPlayerItem(self.pos, slot, True) or {}
        if stack.get("newItemName") != "dec:magic_scroll_blue" or stack.get("count") != 1:
            return
        marker = "dec:orders:"
        extra = stack.get("extraId") or ""
        first = not extra
        if first:
            choices = [random.randrange(len(QUESTS)) for _ in range(random.randint(1, 3))]
            page = 0
        else:
            if not extra.startswith(marker):
                return
            try:
                choices, page = json.loads(extra[len(marker):])
                if (not isinstance(choices, list) or not 1 <= len(choices) <= 3 or
                        not isinstance(page, int) or not 0 <= page < len(choices) or
                        any(not isinstance(i, int) or not 0 <= i < len(QUESTS) for i in choices)):
                    return
            except (TypeError, ValueError):
                return
            if self.factory.CreatePlayer(player).isSneaking():
                if not self.submit_order(player, comp, slot, stack, QUESTS[choices[page]]):
                    self.scroll_message(player, u"§c提交失败，请检查装备、等级和材料。")
                return
            page = (page + 1) % len(choices)
        updated = dict(stack, extraId=marker + json.dumps([choices, page]))
        key = (self.pos, slot)
        if not (comp.SetPlayerAllItems({key: updated}) or {}).get(key):
            return
        task = QUESTS[choices[page]]
        self.scroll_message(player, u"§b蓝魔法卷轴 %d/%d · %s §f%s\n%s\n§e使用翻页，潜行使用提交。完成一项后消耗卷轴。" %
                            (page + 1, len(choices), task["lore"], task["title"], task["text"]))

    def submit_order(self, player, comp, slot, scroll, task):
        if task["level"] and self.factory.CreateLv(player).GetPlayerLevel() < task["level"]:
            return False
        armor = {"head": 0, "chest": 1, "legs": 2, "feet": 3}
        needed = {}
        for need in task["needs"]:
            item = need["item"]
            if need["slot"]:
                worn = comp.GetPlayerItem(api.GetMinecraftEnum().ItemPosType.ARMOR, armor[need["slot"]], True) or {}
                if worn.get("newItemName") not in (item, item.replace("minecraft:copper_", "dec:compat_copper_")):
                    return False
            else:
                needed[item] = needed.get(item, 0) + need["count"]

        # 先合并重复材料，再规划各槽扣量。未凑齐全部材料前不写背包。
        aliases = {"minecraft:yellow_flower": "minecraft:dandelion", "minecraft:snow": "minecraft:snow_block"}
        old = {slot: scroll}
        counts = {}
        for index in range(36):
            if not needed:
                break
            if index == slot:
                continue
            stack = comp.GetPlayerItem(self.pos, index, True) or {}
            item = stack.get("newItemName")
            item = aliases.get(item, item)
            if item not in needed:
                continue
            take = min(needed[item], stack["count"])
            old[index] = stack
            counts[index] = stack["count"] - take
            needed[item] -= take
            if not needed[item]:
                del needed[item]
        if needed or comp.GetSelectSlotId() != slot or comp.GetPlayerItem(self.pos, slot, True) != scroll:
            return False

        # 最后才扣当前卷轴。旧版接口逐槽返回结果，失败时按原物品字典恢复。
        restore = {}
        for index in sorted(counts) + [slot]:
            if not comp.SetInvItemNum(index, counts.get(index, 0)):
                if restore:
                    comp.SetPlayerAllItems(restore)
                return False
            restore[(self.pos, index)] = old[index]
        if self.command.SetCommand('/loot give @s loot "tasks/%s"' % task["id"], player) is False:
            comp.SetPlayerAllItems(restore)
            return False
        self.command.SetCommand("/xp %d @s" % task["xp"], player)
        self.scroll_message(player, u"§a%s +%d 经验" % (task["complete"], task["xp"]))
        return True


    def reduce_cooldowns(self, player, comp):
        deadlines = self.ready_at.get(player)
        if not deadlines:
            return
        positions = api.GetMinecraftEnum().ItemPosType
        for key, pos in (("offhand", positions.OFFHAND), ("head", positions.ARMOR)):
            held = comp.GetPlayerItem(pos, 0, False) or {}
            item = held.get("newItemName") or held.get("itemName")
            for group, ticks in EQUIPMENT[key].get(item, {}).items():
                if group in deadlines:
                    deadlines[group] -= ticks
        for group in list(deadlines):
            if deadlines[group] <= self.tick:
                del deadlines[group]

    def held(self, event, prefix):
        player = event.get("playerId") or event.get("entityId")
        if not player or event.get("cancel"):
            return
        comp = self.factory.CreateItem(player)
        slot = comp.GetSelectSlotId()
        item = event.get("itemDict") or comp.GetPlayerItem(self.pos, slot, True) or {}
        name = event.get("itemName") or item.get("newItemName") or item.get("itemName")
        if name and name.startswith("dec:"):
            if prefix == "use_" and name in COOLDOWNS:
                group, duration = COOLDOWNS[name]
                deadlines = self.ready_at.setdefault(player, {})
                if self.tick < deadlines.get(group, 0):
                    event["cancel"] = True
                    return
                deadlines[group] = self.tick + duration
            if prefix == "use_" and name in self.missiles:
                self.ring(player, comp)
            callback = getattr(self, prefix + name[4:], None)
            if callback:
                callback(player, comp, slot, event.get("victimId") or player)

    # 打包时由物品自身的 cooldownCategory 提供可触发戒指的投掷物名称。
    missiles = frozenset()  # missile_items

    def ring(self, player, comp):
        if self.tick < self.ring_until.get(player, 0):
            return
        off = api.GetMinecraftEnum().ItemPosType.OFFHAND
        item = comp.GetPlayerItem(off, 0, True) or {}
        name = item.get("newItemName") or item.get("itemName")
        if name == "dec:gold_ring" and random.random() < 0.4:
            self.projectiles.CreateProjectileEntity(player, "dec:golden_energy_ball", {"power": 0.8})
            duration = 20
        elif name == "dec:diamond_ring" and random.random() < 0.3:
            self.projectiles.CreateProjectileEntity(player, "dec:stream_energy_ball", {"power": 0.8})
            self.second_shot[player] = self.tick + 4
            duration = 24
        elif name == "dec:emerald_ring" and random.random() < 0.2:
            self.projectiles.CreateProjectileEntity(player, "dec:pure_energy_ball", {"power": 0.8})
            duration = 10
        elif name == "dec:heart_ring" and random.random() < 0.2:
            attr = self.factory.CreateAttr(player)
            hp = api.GetMinecraftEnum().AttrType.HEALTH
            attr.SetAttrValue(hp, min(attr.GetAttrMaxValue(hp), attr.GetAttrValue(hp) + 4))
            if random.random() < 0.5:
                self.factory.CreateEffect(player).AddEffectToEntity("strength", 5, 0, True)
            self.command.SetCommand("/particle dec:blood_spore_sweep_particle ~~~", player)
            duration = 100
        else:
            return
        self.ring_until[player] = self.tick + duration
        remaining = comp.GetItemDurability(off, 0)
        if remaining <= 1:
            item["count"] = 0
            comp.SetPlayerAllItems({(off, 0): item})
        else:
            comp.SetItemDurability(off, 0, remaining - 1)

    def excavate(self, player, types):
        for x in ("~0.4", "~", "~-0.4"):
            for z in ("~0.4", "~", "~-0.4"):
                if x == z == "~":
                    continue
                for y in ("~", "~1"):
                    pos = x + y + z
                    for block in types:
                        self.command.SetCommand("/execute if block %s %s run setblock %s air [] destroy" % (pos, block, pos), player)

    def use_absolute_zero(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 19:
            self.command.SetCommand("/playsound dig.snow @a ~~~", player)
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add absolute_zero_skill", player)
            self.command.SetCommand("/particle dec:absolute_zero_particle ^^^1", player)
            self.command.SetCommand("/particle dec:absolute_zero_smoke_particle ^^^1", player)
            self.command.SetCommand("/execute positioned ^^^1 run effect @e[tag=!absolute_zero_skill,type=!item,r=2] slowness 10 0", player)
            self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!absolute_zero_skill,type=!item,r=2] 12 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/tag @s remove absolute_zero_skill", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 19", player)
            for _ in range(5):
                self.projectiles.CreateProjectileEntity(player, "dec:blizzard_energy", {"power": 0.05})
            self.wear(player, comp, slot, 1)

    def attack_absolute_zero(self, player, comp, slot, target):
        roll = random.random() * 6
        if roll < 1:
            self.command.SetCommand("/playsound dig.snow @a ~~~", player)
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add absolute_zero_skill", player)
            self.command.SetCommand("/particle dec:absolute_zero_particle ^^^1", player)
            self.command.SetCommand("/particle dec:absolute_zero_smoke_small_particle ^^^1", player)
            self.command.SetCommand("/execute positioned ^^^1 run effect @e[tag=!absolute_zero_skill,type=!item,r=1.1] slowness 4 0", player)
            self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!absolute_zero_skill,type=!item,r=1.1] 6 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/tag @s remove absolute_zero_skill", player)
        elif roll < 6:
            pass

    def use_amethyst_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add amethyst_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!amethyst_dagger_skill] 12 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove amethyst_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_amethyst_ray_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 5:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 5", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:amethyst_energy_ray", {"power": 1.4})
            self.wear(player, comp, slot, 1)

    def use_angel_purification(self, player, comp, slot, target):
        self.command.SetCommand("/playsound game.player.attack.strong @a ~~~ 10 1 1", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.projectiles.CreateProjectileEntity(player, "dec:angel_purification_blade", {"power": 10})
        self.wear(player, comp, slot, 1)

    def eat_apple_juice(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 20, 1, True)

    def eat_apple_pie(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 20, 2, True)

    def use_bamboo_katana(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.command.SetCommand("/tag @s add bamboo_katana_skill", player)
        self.command.SetCommand("/particle dec:bamboo_katana_particle ^^^1", player)
        self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!bamboo_katana_skill,type=!item,r=1.2] 4 entity_attack entity @s", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
        self.command.SetCommand("/tag @s remove bamboo_katana_skill", player)

    def attack_bamboo_katana(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 6:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add bamboo_katana_skill", player)
            self.command.SetCommand("/particle dec:bamboo_katana_particle ^^^1", player)
            self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!bamboo_katana_skill,type=!item,r=1.2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/tag @s remove bamboo_katana_skill", player)
        if self.score(player, "skill_count") < 7:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_bamboo_yataghan(self, player, comp, slot, target):
        if comp.GetItemDurability(self.pos, slot) > 7:
            self.wear(player, comp, slot, 7)
            self.projectiles.CreateProjectileEntity(player, "dec:bamboo_yataghan", {"power": 3})

    def use_bat_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 4:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 4", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:little_bat", {"power": 1})
            self.wear(player, comp, slot, 1)

    def eat_bizarre_chilli(self, player, comp, slot, target):
        roll = random.random() * 20
        if roll < 1:
            self.factory.CreateEffect(player).AddEffectToEntity("speed", 50, 0, True)
        elif roll < 3:
            self.factory.CreateEffect(player).AddEffectToEntity("jump_boost", 40, 2, True)
        elif roll < 7:
            self.factory.CreateEffect(player).AddEffectToEntity("jump_boost", 40, 1, True)
        elif roll < 13:
            self.factory.CreateEffect(player).AddEffectToEntity("jump_boost", 40, 0, True)
        elif roll < 15:
            self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 40, 0, True)
        elif roll < 16:
            self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 40, 1, True)
        elif roll < 17:
            self.factory.CreateEffect(player).AddEffectToEntity("hunger", 60, 0, True)
        elif roll < 18:
            self.factory.CreateEffect(player).AddEffectToEntity("blindness", 20, 0, True)
        elif roll < 19:
            self.factory.CreateEffect(player).AddEffectToEntity("darkness", 40, 0, True)
        elif roll < 20:
            self.factory.CreateEffect(player).AddEffectToEntity("wither", 12, 0, True)

    def use_blaze_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 6:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 6", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:fire_storm", {"power": 1})
            self.wear(player, comp, slot, 1)

    def use_blizzard_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 6:
            self.command.SetCommand("/playsound dig.snow @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 7", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            for _ in range(7):
                self.projectiles.CreateProjectileEntity(player, "dec:blizzard_energy", {"power": 0.05})
            self.wear(player, comp, slot, 1)

    def use_blood_mare(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.command.SetCommand("/tag @s add blood_mare_skill", player)
        self.command.SetCommand("/particle dec:blood_mare_particle ^^^1", player)
        self.command.SetCommand("/particle dec:blood_spore_sweep_particle ^^^1", player)
        self.command.SetCommand("/execute positioned ^^^1 if entity @e[tag=!blood_mare_skill,type=!item,r=1.3] run effect @s regeneration 4 0", player)
        self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!blood_mare_skill,type=!item,r=1.3] 8 entity_attack entity @s", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
        self.command.SetCommand("/tag @s remove blood_mare_skill", player)

    def attack_blood_mare(self, player, comp, slot, target):
        if self.factory.CreateAttr(player).GetAttrValue(api.GetMinecraftEnum().AttrType.HEALTH) <= 2:
            roll = random.random() * 4
            if roll < 3:
                self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
                self.command.SetCommand("/tag @s add blood_mare_skill", player)
                self.command.SetCommand("/particle dec:blood_mare_particle ^^^1", player)
                self.command.SetCommand("/particle dec:blood_spore_sweep_particle ^^^1", player)
                self.command.SetCommand("/execute positioned ^^^1 if entity @e[tag=!blood_mare_skill,type=!item,r=1.3] run effect @s regeneration 3 1", player)
                self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!blood_mare_skill,type=!item,r=1.3] 7 entity_attack entity @s", player)
                self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
                self.command.SetCommand("/tag @s remove blood_mare_skill", player)
                self.wear(player, comp, slot, 2)
            elif roll < 4:
                pass
        if self.score(player, "skill_count") > 3 and self.factory.CreateAttr(player).GetAttrValue(api.GetMinecraftEnum().AttrType.HEALTH) > 2:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add blood_mare_skill", player)
            self.command.SetCommand("/particle dec:blood_mare_particle ^^^1", player)
            self.command.SetCommand("/particle dec:blood_spore_sweep_particle ^^^1", player)
            self.command.SetCommand("/execute positioned ^^^1 if entity @e[tag=!blood_mare_skill,type=!item,r=1.3] run effect @s regeneration 4 0", player)
            self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!blood_mare_skill,type=!item,r=1.3] 8 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/tag @s remove blood_mare_skill", player)
        if self.score(player, "skill_count") < 4 and self.factory.CreateAttr(player).GetAttrValue(api.GetMinecraftEnum().AttrType.HEALTH) > 2:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_blood_meat(self, player, comp, slot, target):
        self.command.SetCommand("/execute if score IsNight global = zero global run tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:blood_meat_day.name\" } ] }", player)
        self.command.SetCommand("/execute if score IsNight global = one global if score NightRandom global = one global run tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:blood_meat_already.name\" } ] }", player)
        self.command.SetCommand("/execute if score IsNight global = one global unless score NightRandom global = one global run tag @s add blood_meat_skill", player)
        self.command.SetCommand("/execute if entity @s[tag=blood_meat_skill] run tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:blood_meat_success.name\" } ] }", player)
        self.command.SetCommand("/execute if entity @s[tag=blood_meat_skill] run scoreboard players set NightRandom global 1", player)
        self.command.SetCommand("/execute if entity @s[tag=blood_meat_skill] run clear @s dec:blood_meat 0 1", player)
        self.command.SetCommand("/execute if entity @s[tag=blood_meat_skill] run playsound mob.drowned.say @a ~~~", player)
        self.command.SetCommand("/tag @s remove blood_meat_skill", player)

    def use_blood_sickle(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 1:
            self.command.SetCommand("/tag @s add blood_sickle_skill", player)
            self.command.SetCommand("/damage @e[r=4,rm=2] 2 magic entity @s", player)
            self.command.SetCommand("/particle dec:blood_spore_ball_particle ~~~", player)
            self.command.SetCommand("/execute positioned as @e[r=4,rm=2,tag=!blood_sickle_skill] run particle dec:blood_spore_seep_particle ~~~", player)
            self.command.SetCommand("/execute if entity @e[r=4,rm=2,tag=!blood_sickle_skill] run effect @s[scores={magicpoint=1..},tag=blood_sickle_skill] regeneration 3 0", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 1", player)
            self.command.SetCommand("/tag @s remove blood_sickle_skill", player)
            self.wear(player, comp, slot, 1)

    def attack_blood_sickle(self, player, comp, slot, target):
        roll = random.random() * 9
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 5, 0, True)
            self.command.SetCommand("/particle dec:blood_spore_parasitic_particle ~~3~", target)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:blood_sickle_particle ^^^1", player)
        elif roll < 9:
            pass
        roll = random.random() * 8
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 5, 0, True)
            self.command.SetCommand("/particle dec:blood_spore_parasitic_particle ~~3~", target)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:blood_sickle_particle ^^^1", player)
        elif roll < 8:
            pass

    def eat_blood_worm(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("strength", 20, 1, True)

    def use_blue_gem(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s[scores={maxmagic=..38}] add clear_blue_gem", player)
        self.command.SetCommand("/tellraw @s[scores={maxmagic=38..59}] { \"rawtext\" : [ { \"translate\" : \"text.dec:blue_gem_max.name\" } ] }", player)
        self.command.SetCommand("/tellraw @s[scores={maxmagic=60..}] { \"rawtext\" : [ { \"translate\" : \"text.dec:red_gem_max.name\" } ] }", player)
        self.command.SetCommand("/scoreboard players add @s[tag=clear_blue_gem] maxmagic 2", player)
        self.command.SetCommand("/tellraw @s[tag=clear_blue_gem] { \"rawtext\" : [ { \"translate\" : \"text.dec:blue_gem_magic_up.name\" },{ \"score\":{ \"name\": \"@s\",\"objective\": \"maxmagic\" } } ] }", player)
        self.command.SetCommand("/clear @s[tag=clear_blue_gem] dec:blue_gem 0 1", player)
        self.command.SetCommand("/tag @s[tag=clear_blue_gem] remove clear_blue_gem", player)

    def eat_blue_jellyfish(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 7:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 5, 2, True)
        elif roll < 10:
            pass
        roll = random.random() * 2
        if roll < 1:
            self.factory.CreateEffect(player).AddEffectToEntity("instant_damage", 1, 0, True)
        elif roll < 2:
            pass

    def use_blue_of_the_sea(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 3:
            self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 3", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:hard_bubble", {"power": 0.9})
            self.projectiles.CreateProjectileEntity(player, "dec:hard_bubble", {"power": 0.3})
            for _ in range(2):
                self.projectiles.CreateProjectileEntity(player, "dec:hard_bubble", {"power": 0.18})
            self.wear(player, comp, slot, 1)

    def attack_bone_sword(self, player, comp, slot, target):
        self.factory.CreateEffect(target).AddEffectToEntity("weakness", 5, 0, True)

    def eat_candy_cane(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 7, 1, True)

    def use_chaos_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 10:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 10", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:son_of_chaos", {"power": 1})
            self.wear(player, comp, slot, 1)

    def use_chicken_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 3:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 3", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:angry_chicken", {"power": 1})
            self.wear(player, comp, slot, 1)

    def eat_chocolates(self, player, comp, slot, target):
        roll = random.random() * 11
        if roll < 8:
            self.factory.CreateEffect(player).AddEffectToEntity("speed", 20, 0, True)
        elif roll < 11:
            pass

    def use_christmas_sock(self, player, comp, slot, target):
        self.command.SetCommand("/loot give @s loot \"items/christmas_sock\"", player)
        self.command.SetCommand("/clear @s dec:christmas_sock 0 1", player)
        self.command.SetCommand("/playsound vault.insert_item @a ~~~", player)

    def eat_coffee_of_lileyi(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("village_hero", 600, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("haste", 600, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("speed", 600, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("night_vision", 600, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("strength", 600, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 600, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("fire_resistance", 600, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("water_breathing", 600, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 600, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("absorption", 600, 0, True)

    def eat_cooked_brain(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 3:
            self.factory.CreateEffect(player).AddEffectToEntity("nausea", 15, 0, True)
        elif roll < 10:
            pass

    def use_copper_battleaxe(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.command.SetCommand("/tag @s add copper_battleaxe_skill", player)
        self.command.SetCommand("/particle dec:copper_battleaxe_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:copper_battleaxe_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:copper_battleaxe_ring_particle ~~0.5~", player)
        self.command.SetCommand("/damage @e[tag=!copper_battleaxe_skill,type=!item,x=~,y=~,z=~1,r=1.3] 6 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!copper_battleaxe_skill,type=!item,x=~,y=~,z=~-1,r=1.3] 6 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!copper_battleaxe_skill,type=!item,x=~1,y=~,z=~,r=1.3] 6 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!copper_battleaxe_skill,type=!item,x=~-1,y=~,z=~,r=1.3] 6 entity_attack entity @s", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.rolling", player)
        self.command.SetCommand("/tag @s remove copper_battleaxe_skill", player)

    def attack_copper_battleaxe(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 4:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add copper_battleaxe_skill", player)
            self.command.SetCommand("/particle dec:copper_battleaxe_ring_particle ~~0.5~", player)
            self.command.SetCommand("/particle dec:copper_battleaxe_ring_particle ~~0.5~", player)
            self.command.SetCommand("/damage @e[tag=!copper_battleaxe_skill,type=!item,x=~,y=~,z=~1,r=1.3] 3 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!copper_battleaxe_skill,type=!item,x=~,y=~,z=~-1,r=1.3] 3 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!copper_battleaxe_skill,type=!item,x=~1,y=~,z=~,r=1.3] 3 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!copper_battleaxe_skill,type=!item,x=~-1,y=~,z=~,r=1.3] 3 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.rolling", player)
            self.command.SetCommand("/tag @s remove copper_battleaxe_skill", player)
        if self.score(player, "skill_count") < 5:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_copper_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add copper_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!copper_dagger_skill] 15 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove copper_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def attack_copper_sickle(self, player, comp, slot, target):
        roll = random.random() * 9
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 5, 0, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:copper_sickle_particle ^^^1", player)
        elif roll < 9:
            pass
        roll = random.random() * 8
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 5, 0, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:copper_sickle_particle ^^^1", player)
        elif roll < 8:
            pass

    def use_crystal_nucleus(self, player, comp, slot, target):
        if self.score(player, "magicpoint") <= 60:
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/scoreboard players add @s magicpoint 20", player)
            self.command.SetCommand("/clear @s dec:crystal_nucleus 0 1", player)

    def use_dead_wood_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add dead_wood_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!dead_wood_dagger_skill] 14 entity_attack entity @s", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run effect @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!dead_wood_dagger_skill] poison 14 1", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run effect @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!dead_wood_dagger_skill] wither 5", player)
        self.command.SetCommand("/tag @s remove dead_wood_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_dead_wood_rapier(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.sustain(player, "dead_wood_rapier_skill", 4, "magic")
        self.command.SetCommand("/scriptevent dec:sustain_particle dec:dead_wood_wake_particle;17;1", player)
        self.dash(player, 3.2)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/effect @e[r=3,rm=1,type=!item,type=!painting] wither 2 0", player)
        self.command.SetCommand("/effect @e[r=3,rm=1,type=!item,type=!painting] poison 3 0", player)

    def attack_dead_wood_rapier(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 5:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.sustain(player, "dead_wood_rapier_skill", 7, "magic")
            self.command.SetCommand("/scriptevent dec:sustain_particle dec:dead_wood_wake_particle;17;1", player)
            self.dash(player, 3)
            self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
            self.command.SetCommand("/effect @e[r=3,rm=1,type=!item,type=!painting] wither 4 0", player)
            self.command.SetCommand("/effect @e[r=3,rm=1,type=!item,type=!painting] poison 6 0", player)
        if self.score(player, "skill_count") < 6:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_deep_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 7:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 7", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:deep_energy", {"power": 1.9})
            self.wear(player, comp, slot, 1)

    def use_destroy_staff(self, player, comp, slot, target):
        self.excavate(player, ["stone","sandstone","red_sandstone","cobblestone"])
        self.wear(player, comp, slot, 1)

    def eat_diamond_apple(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 20, 2, True)
        self.factory.CreateEffect(player).AddEffectToEntity("absorption", 180, 2, True)
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 120, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("fire_resistance", 120, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("strength", 180, 0, True)

    def eat_diamond_apple_enchanted(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 20, 2, True)
        self.factory.CreateEffect(player).AddEffectToEntity("absorption", 180, 2, True)
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 120, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("fire_resistance", 120, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("strength", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("night_vision", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("haste", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("jump_boost", 180, 1, True)

    def use_diamond_crystal_nucleus(self, player, comp, slot, target):
        if self.score(player, "magicpoint") <= 60:
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/scoreboard players add @s magicpoint 30", player)
            self.command.SetCommand("/clear @s dec:diamond_crystal_nucleus 0 1", player)

    def use_diamond_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add diamond_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!diamond_dagger_skill] 18 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove diamond_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def attack_diamond_sickle(self, player, comp, slot, target):
        roll = random.random() * 7
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 8, 0, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:diamond_sickle_particle ^^^1", player)
        elif roll < 7:
            pass
        roll = random.random() * 5
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 8, 1, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:diamond_sickle_particle ^^^1", player)
        elif roll < 5:
            pass

    def use_diamond_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") < 3:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        if self.score(player, "magicpoint") >= 3:
            if self.score(player, "skill_count") < 6:
                self.command.SetCommand("/scoreboard players add @s skill_count 1", player)
                self.wear(player, comp, slot, 1)
            if self.score(player, "skill_count") >= 5:
                self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
                self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
                self.command.SetCommand("/scoreboard players remove @s magicpoint 3", player)
                self.projectiles.CreateProjectileEntity(player, "dec:stream_energy_ball", {"power": 1.45})
                self.wear(player, comp, slot, 1)
            if self.score(player, "skill_count") >= 6:
                self.command.SetCommand("/scoreboard players set @s skill_count 0", player)

    def use_drift_bottle(self, player, comp, slot, target):
        roll = random.random() * 2
        if roll < 1:
            self.read_page(player)
            self.command.SetCommand("/replaceitem entity @s slot.weapon.mainhand 0 glass_bottle", player)
        elif roll < 2:
            self.read_page(player)
            self.read_page(player)
            self.command.SetCommand("/replaceitem entity @s slot.weapon.mainhand 0 glass_bottle", player)

    def use_dust_destroyer(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 1:
            self.command.SetCommand("/scoreboard players remove @s magicpoint 1", player)
            self.command.SetCommand("/execute as @s[scores={magicpoint=1..}] run summon dec:wither_cloud ^^^5", player)
            self.command.SetCommand("/execute as @s[scores={magicpoint=1..}] run summon dec:wither_cloud ^^^3", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)

    def use_dust_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 6:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 6", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:elf_of_dust", {"power": 1})
            self.wear(player, comp, slot, 1)

    def use_echo_of_deep(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 15:
            self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 15", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.shoot", player)
            self.command.SetCommand("/execute anchored eyes run particle dec:flintlock_smoke_particle ^^^1", player)
            self.command.SetCommand("/camerashake add @s 1 0.1 rotational", player)
            self.projectiles.CreateProjectileEntity(player, "dec:bullet_by_echo_of_deep", {"power": 0.8})
            self.projectiles.CreateProjectileEntity(player, "dec:bullet_by_echo_of_deep", {"power": 0.16})
            self.wear(player, comp, slot, 1)

    def eat_emerald_apple(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("village_hero", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("haste", 180, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("speed", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("night_vision", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("strength", 180, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 180, 0, True)

    def eat_emerald_apple_enchanted(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("village_hero", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("haste", 180, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("speed", 180, 2, True)
        self.factory.CreateEffect(player).AddEffectToEntity("night_vision", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("strength", 180, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 180, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("jump_boost", 180, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("saturation", 60, 0, True)

    def use_emerald_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add emerald_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!emerald_dagger_skill] 16 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove emerald_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_emerald_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 7:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 8", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:pure_energy_ball", {"power": 1.7})
            self.wear(player, comp, slot, 1)

    def use_ender_crystal_nucleus(self, player, comp, slot, target):
        if self.score(player, "magicpoint") <= 60:
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/scoreboard players add @s magicpoint 40", player)
            self.command.SetCommand("/clear @s dec:ender_crystal_nucleus 0 1", player)

    def use_ender_egg(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s[tag=hpl6] add uptohpl7", player)
        self.command.SetCommand("/tag @s[tag=uptohpl7] add hpl7", player)
        self.command.SetCommand("/tag @s[tag=uptohpl7] remove hpl6", player)
        self.command.SetCommand("/tellraw @s[tag=uptohpl7] { \"rawtext\" : [ { \"translate\" : \"text.dec:uptohpl7.name\" } ] }", player)
        self.command.SetCommand("/tag @s[tag=hpl7,tag=!uptohpl7] add uptohpl8", player)
        self.command.SetCommand("/tag @s[tag=uptohpl8] add hpl8", player)
        self.command.SetCommand("/tag @s[tag=uptohpl8] remove hpl7", player)
        self.command.SetCommand("/tellraw @s[tag=uptohpl8] { \"rawtext\" : [ { \"translate\" : \"text.dec:uptohpl8.name\" } ] }", player)
        self.command.SetCommand("/clear @s[tag=uptohpl7] dec:ender_egg 0 1", player)
        self.command.SetCommand("/clear @s[tag=uptohpl8] dec:ender_egg 0 1", player)
        self.command.SetCommand("/tag @s[tag=uptohpl7] remove uptohpl7", player)
        self.command.SetCommand("/tag @s[tag=uptohpl8] remove uptohpl8", player)

    def use_energy_ray_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 3:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 3", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:energy_ray", {"power": 1.4})
            self.wear(player, comp, slot, 1)

    def use_everlasting_winter_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add everlasting_winter_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/effect @e[r=4,tag=!everlasting_winter_dagger_skill] slowness 3 1", player)
        self.command.SetCommand("/particle dec:everlasting_winter_seep_particle ~~~", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!everlasting_winter_dagger_skill] 21 entity_attack entity @s", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run effect @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!everlasting_winter_dagger_skill] slowness 3 6", player)
        self.command.SetCommand("/execute positioned ^^^0.8 at @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!everlasting_winter_dagger_skill] run particle dec:everlasting_winter_gather_particle ~~~", player)
        self.command.SetCommand("/tag @s remove everlasting_winter_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_everlasting_winter_heart(self, player, comp, slot, target):
        self.command.SetCommand("/execute if score IsNight global = zero global run tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:everlasting_winter_heart_day.name\" } ] }", player)
        self.command.SetCommand("/execute if score IsNight global = four global if score NightRandom global = four global run tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:everlasting_winter_heart_already.name\" } ] }", player)
        self.command.SetCommand("/execute if score IsNight global = one global unless score NightRandom global = four global run tag @s add everlasting_winter_heart_skill", player)
        self.command.SetCommand("/execute if entity @s[tag=everlasting_winter_heart_skill] run tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:everlasting_winter_heart_success.name\" } ] }", player)
        self.command.SetCommand("/execute if entity @s[tag=everlasting_winter_heart_skill] run scoreboard players set NightRandom global 4", player)
        self.command.SetCommand("/execute if entity @s[tag=everlasting_winter_heart_skill] run clear @s dec:everlasting_winter_heart 0 1", player)
        self.command.SetCommand("/execute if entity @s[tag=everlasting_winter_heart_skill] run playsound conduit.activate @a ~~~", player)
        self.command.SetCommand("/tag @s remove everlasting_winter_heart_skill", player)

    def use_everlasting_winter_sickle(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 1:
            self.command.SetCommand("/tag @s add everlasting_winter_sickle", player)
            self.command.SetCommand("/effect @e[r=4,rm=2,tag=!everlasting_winter_sickle] slowness 3 1", player)
            self.command.SetCommand("/particle dec:everlasting_winter_seep_particle ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s[tag=everlasting_winter_sickle] magicpoint 1", player)
            self.command.SetCommand("/tag @s remove everlasting_winter_sickle", player)
            self.wear(player, comp, slot, 1)

    def attack_everlasting_winter_sickle(self, player, comp, slot, target):
        roll = random.random() * 6
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 2, 6, True)
            self.command.SetCommand("/particle dec:frozen_attack_particle ~~~", target)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:everlasting_winter_sickle_particle ^^^1", player)
        elif roll < 6:
            pass
        roll = random.random() * 5
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 5, 2, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:everlasting_winter_sickle_particle ^^^1", player)
        elif roll < 5:
            pass

    def use_everlasting_winter_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 10:
            self.command.SetCommand("/playsound dig.snow @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 10", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:winter_energy", {"power": 1.6})
            self.wear(player, comp, slot, 1)

    def use_everlasting_winter_sword(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 1:
            self.command.SetCommand("/tag @s add everlasting_winter_sword", player)
            self.command.SetCommand("/effect @e[r=4,rm=2,tag=!everlasting_winter_sword] slowness 3 1", player)
            self.command.SetCommand("/particle dec:everlasting_winter_seep_particle ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s[tag=everlasting_winter_sword] magicpoint 1", player)
            self.command.SetCommand("/tag @s remove everlasting_winter_sword", player)

    def use_experience_book(self, player, comp, slot, target):
        self.command.SetCommand("/xp 2L @s", player)
        self.command.SetCommand("/clear @s dec:experience_book 0 1", player)
        self.command.SetCommand("/loot give @s[lm=12] loot \"items/experience_book_empty\"", player)

    def use_experience_book_empty(self, player, comp, slot, target):
        self.command.SetCommand("/tellraw @s[l=11] { \"rawtext\" : [ { \"translate\" : \"text.dec:experience_book_empty_fail.name\" } ] }", player)
        self.command.SetCommand("/clear @s[lm=12] dec:experience_book_empty 0 1", player)
        self.command.SetCommand("/loot give @s[lm=12] loot \"items/experience_book\"", player)
        self.command.SetCommand("/xp -2L @s[lm=12]", player)

    def use_experience_book_pro_empty(self, player, comp, slot, target):
        self.command.SetCommand("/clear @s[lm=2] dec:experience_book_pro_empty 0 1", player)
        self.command.SetCommand("/loot give @s[lm=2] loot \"items/experience_book\"", player)
        self.command.SetCommand("/xp -2L @s[lm=2]", player)

    def use_final_crystal_nucleus(self, player, comp, slot, target):
        if self.score(player, "magicpoint") <= 69:
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/scoreboard players add @s magicpoint 1", player)
        self.wear(player, comp, slot, 1)

    def use_flare_magic_book(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 6 and self.score(player, "skill_count") > 4:
            self.command.SetCommand("/particle dec:fire_powering_particle ~~0.5~", player)
            self.command.SetCommand("/playsound fire.fire @a ~~~", player)
            self.command.SetCommand("/playsound mob.blaze.shoot @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 6", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:spots_by_book", {"power": 1.5})
            self.wear(player, comp, slot, 1)
        if self.score(player, "skill_count") >= 10:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        if self.score(player, "skill_count") <= 12:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)
            roll = random.random() * 16
            if roll < 4:
                self.projectiles.CreateProjectileEntity(player, "dec:spots_overflow", {"power": 0.7})
            elif roll < 6:
                self.projectiles.CreateProjectileEntity(player, "dec:spots_overflow", {"power": 0.7})
                self.game.AddTimer(0.5, lambda: self.projectiles.CreateProjectileEntity(player, "dec:spots_overflow", {"power": 0.7}))
            elif roll < 7:
                self.projectiles.CreateProjectileEntity(player, "dec:spots_overflow", {"power": 0.7})
                self.game.AddTimer(0.5, lambda: self.projectiles.CreateProjectileEntity(player, "dec:spots_overflow", {"power": 0.7}))
                self.game.AddTimer(1, lambda: self.projectiles.CreateProjectileEntity(player, "dec:spots_overflow", {"power": 0.7}))
            elif roll < 16:
                pass
        if self.score(player, "skill_count") == 2 or self.score(player, "skill_count") == 4:
            self.command.SetCommand("/playsound fire.fire @a ~~~", player)
            self.command.SetCommand("/particle dec:fire_powering_particle ~~0.5~", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.sword_charge", player)

    def eat_fritillary(self, player, comp, slot, target):
        self.command.SetCommand("/effect @s poison 0", player)

    def eat_frozen_fish(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("slowness", 30, 1, True)

    def use_frozen_ray_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 4:
            self.command.SetCommand("/playsound dig.snow @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 4", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:frozen_ray", {"power": 0.3})
            self.wear(player, comp, slot, 1)

    def use_frozen_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") < 1:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        if self.score(player, "magicpoint") >= 1:
            if self.score(player, "skill_count") < 6:
                self.command.SetCommand("/scoreboard players add @s skill_count 1", player)
            if self.score(player, "skill_count") >= 4:
                self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
                self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
                self.command.SetCommand("/scoreboard players remove @s magicpoint 3", player)
                self.projectiles.CreateProjectileEntity(player, "minecraft:snowball", {"power": 1})
                self.wear(player, comp, slot, 1)
            if self.score(player, "skill_count") >= 6:
                self.command.SetCommand("/scoreboard players set @s skill_count 0", player)

    def use_ghost_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add ghost_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!ghost_dagger_skill] 22 entity_attack entity @s", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run effect @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!ghost_dagger_skill] invisibility 3 0", player)
        self.command.SetCommand("/execute positioned ^^^0.8 at @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!ghost_dagger_skill] run particle dec:ghost_sickle_particle ~~~", player)
        self.command.SetCommand("/tag @s remove ghost_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_ghost_dirt_wall(self, player, comp, slot, target):
        self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
        self.command.SetCommand("/fill ~-1~2~2 ~1~-2~2 dec:dirt_ghost_block [] replace air []", player)
        self.command.SetCommand("/fill ~2~-2~1 ~2~2~-1 dec:dirt_ghost_block [] replace air []", player)
        self.command.SetCommand("/fill ~1~-2~-2 ~-1~2~-2 dec:dirt_ghost_block [] replace air []", player)
        self.command.SetCommand("/fill ~-2~2~-1 ~-2~-2~1 dec:dirt_ghost_block [] replace air []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~-1~2~2 ~1~-2~2 dec:dirt_ghost_block [] replace tallgrass []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~2~-2~1 ~2~2~-1 dec:dirt_ghost_block [] replace tallgrass []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~1~-2~-2 ~-1~2~-2 dec:dirt_ghost_block [] replace tallgrass []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~-2~2~-1 ~-2~-2~1 dec:dirt_ghost_block [] replace tallgrass []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~-1~2~2 ~1~-2~2 dec:dirt_ghost_block [] replace red_flower []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~2~-2~1 ~2~2~-1 dec:dirt_ghost_block [] replace red_flower []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~1~-2~-2 ~-1~2~-2 dec:dirt_ghost_block [] replace red_flower []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~-2~2~-1 ~-2~-2~1 dec:dirt_ghost_block [] replace red_flower []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~-1~2~2 ~1~-2~2 dec:dirt_ghost_block [] replace yellow_flower []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~2~-2~1 ~2~2~-1 dec:dirt_ghost_block [] replace yellow_flower []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~1~-2~-2 ~-1~2~-2 dec:dirt_ghost_block [] replace yellow_flower []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~-2~2~-1 ~-2~-2~1 dec:dirt_ghost_block [] replace yellow_flower []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~-1~2~2 ~1~-2~2 dec:dirt_ghost_block [] replace vine []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~2~-2~1 ~2~2~-1 dec:dirt_ghost_block [] replace vine []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~1~-2~-2 ~-1~2~-2 dec:dirt_ghost_block [] replace vine []", player)
        self.command.SetCommand("/execute if entity @s[m=!2] run fill ~-2~2~-1 ~-2~-2~1 dec:dirt_ghost_block [] replace vine []", player)
        self.command.SetCommand("/clear @s dec:ghost_dirt_wall 0 1", player)

    def attack_ghost_sickle(self, player, comp, slot, target):
        roll = random.random() * 9
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 5, 1, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:ghost_sickle_particle ^^^1", player)
        elif roll < 9:
            pass
        roll = random.random() * 6
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("invisibility", 3, 0, True)
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 3, 255, True)
            self.command.SetCommand("/particle dec:ghost_spurt_particle ~~~", target)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:ghost_sickle_particle ^^^1", player)
        elif roll < 6:
            pass

    def use_ghost_summoner(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 10:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 10", player)
            self.projectiles.CreateProjectileEntity(player, "dec:friendly_little_soul", {"power": 1})
            self.wear(player, comp, slot, 1)

    def attack_ghost_sword(self, player, comp, slot, target):
        roll = random.random() * 6
        if roll < 1:
            self.command.SetCommand("/particle dec:ghost_sickle_particle ~~~", target)
            self.factory.CreateEffect(target).AddEffectToEntity("invisibility", 3, 0, True)
        elif roll < 6:
            pass

    def use_giant_ivy(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 2:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 2", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:growing_energy_ray", {"power": 0.6})
            self.wear(player, comp, slot, 1)

    def eat_gingerbread_man(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 5, 1, True)

    def eat_gingerbread_sword(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 10, 1, True)

    def use_god_of_destroy(self, player, comp, slot, target):
        self.excavate(player, ["stone","sandstone","red_sandstone","cobblestone","cobbled_deepslate","gravel","netherrack","end_stone","dirt","grass","sand","soul_sand","log","log2","leaves","leaves2","tallgrass","red_flower","yellow_flower","double_plant","cactus","chorus_flower","chorus_plant","snow_layer","snow","ice","packed_ice"])
        self.wear(player, comp, slot, 1)

    def use_god_of_sun(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 7:
            self.command.SetCommand("/playsound fire.fire @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 7", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:sun_energy", {"power": 1})
            self.wear(player, comp, slot, 1)

    def attack_gold_sickle(self, player, comp, slot, target):
        roll = random.random() * 5
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 3, 2, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:gold_sickle_particle ^^^1", player)
        elif roll < 5:
            pass
        roll = random.random() * 4
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 3, 2, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:gold_sickle_particle ^^^1", player)
        elif roll < 4:
            pass

    def use_golden_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add golden_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!golden_dagger_skill] 11 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove golden_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_golden_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 5:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 6", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:golden_energy_ball", {"power": 1.3})
            self.wear(player, comp, slot, 1)

    def use_grapeshot_frozen_ball(self, player, comp, slot, target):
        self.command.SetCommand("/particle dec:everlasting_winter_seep_particle ~~~", player)
        self.command.SetCommand("/playsound mob.snowgolem.shoot @a ~~~", player)
        self.command.SetCommand("/clear @s dec:grapeshot_frozen_ball 0 1", player)
        self.projectiles.CreateProjectileEntity(player, "dec:frozen_ball", {"power": 1.9})
        for _ in range(5):
            self.projectiles.CreateProjectileEntity(player, "dec:frozen_ball_inaccurated", {"power": 1.8})

    def use_growth(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 5:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 5", player)
            self.projectiles.CreateProjectileEntity(player, "dec:growing_energy_ray", {"power": 0.42})
            self.wear(player, comp, slot, 1)

    def attack_growth(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 4:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 4", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:growing_energy_ray", {"power": 0.12})

    def use_guide_book(self, player, comp, slot, target):
        self.command.SetCommand("/tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:guide_book_0.name\" } ] }", player)
        self.command.SetCommand("/tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:guide_book_1.name\" } ] }", player)
        self.command.SetCommand("/tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:guide_book_2.name\" } ] }", player)
        self.command.SetCommand("/tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:guide_book_3.name\" } ] }", player)

    def use_hard_bamboo_katana(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.command.SetCommand("/tag @s add hard_bamboo_katana_skill", player)
        self.command.SetCommand("/particle dec:hard_bamboo_katana_particle ^^^1", player)
        self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!hard_bamboo_katana_skill,type=!item,r=1.2] 5 entity_attack entity @s", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
        self.command.SetCommand("/tag @s remove hard_bamboo_katana_skill", player)

    def attack_hard_bamboo_katana(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 5:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add hard_bamboo_katana_skill", player)
            self.command.SetCommand("/particle dec:hard_bamboo_katana_particle ^^^1", player)
            self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!hard_bamboo_katana_skill,type=!item,r=1.2] 5 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/tag @s remove hard_bamboo_katana_skill", player)
        if self.score(player, "skill_count") < 6:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def eat_haste_potion(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("haste", 300, 0, True)

    def use_heart_egg(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s[tag=hpl1] add uptohpl2", player)
        self.command.SetCommand("/tag @s[tag=uptohpl2] add hpl2", player)
        self.command.SetCommand("/tag @a[tag=uptohpl2] remove hpl1", player)
        self.command.SetCommand("/tellraw @s[tag=uptohpl2] { \"rawtext\" : [ { \"translate\" : \"text.dec:uptohpl2.name\" } ] }", player)
        self.command.SetCommand("/tag @s[tag=hpl2,tag=!uptohpl2] add uptohpl3", player)
        self.command.SetCommand("/tag @s[tag=uptohpl3] add hpl3", player)
        self.command.SetCommand("/tag @s[tag=uptohpl3] remove hpl2", player)
        self.command.SetCommand("/tellraw @s[tag=uptohpl3] { \"rawtext\" : [ { \"translate\" : \"text.dec:uptohpl3.name\" } ] }", player)
        self.command.SetCommand("/tag @s[tag=hpl3,tag=!uptohpl2,tag=!uptohpl3] add uptohpl4", player)
        self.command.SetCommand("/tag @s[tag=uptohpl4] add hpl4", player)
        self.command.SetCommand("/tag @s[tag=uptohpl4] remove hpl3", player)
        self.command.SetCommand("/tellraw @s[tag=uptohpl4] { \"rawtext\" : [ { \"translate\" : \"text.dec:uptohpl4.name\" } ] }", player)
        self.command.SetCommand("/clear @s[tag=uptohpl2] dec:heart_egg 0 1", player)
        self.command.SetCommand("/clear @s[tag=uptohpl3] dec:heart_egg 0 1", player)
        self.command.SetCommand("/clear @s[tag=uptohpl4] dec:heart_egg 0 1", player)
        self.command.SetCommand("/tag @s[tag=uptohpl2] remove uptohpl2", player)
        self.command.SetCommand("/tag @s[tag=uptohpl3] remove uptohpl3", player)
        self.command.SetCommand("/tag @s[tag=uptohpl4] remove uptohpl4", player)

    def eat_houttuynia(self, player, comp, slot, target):
        self.command.SetCommand("/effect @s nausea 0", player)

    def use_illager_sword(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.command.SetCommand("/tag @s add illager_sword_skill", player)
        self.command.SetCommand("/particle dec:illager_sword_particle ^^^1", player)
        self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!illager_sword_skill,type=!item,r=1.4] 6 entity_attack entity @s", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
        self.command.SetCommand("/tag @s remove illager_sword_skill", player)
        self.wear(player, comp, slot, 1)

    def attack_illager_sword(self, player, comp, slot, target):
        roll = random.random() * 8
        if roll < 1:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add illager_sword_skill", player)
            self.command.SetCommand("/particle dec:illager_sword_particle ^^^1", player)
            self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!illager_sword_skill,type=!item,r=1.4] 6 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/tag @s remove illager_sword_skill", player)
        elif roll < 8:
            pass

    def use_infinite_crystal_nucleus_1(self, player, comp, slot, target):
        if self.score(player, "magicpoint") <= 39:
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/scoreboard players add @s magicpoint 1", player)
        self.wear(player, comp, slot, 1)

    def use_infinite_crystal_nucleus_2(self, player, comp, slot, target):
        if self.score(player, "magicpoint") <= 49:
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/scoreboard players add @s magicpoint 1", player)
        self.wear(player, comp, slot, 1)

    def use_infinite_crystal_nucleus_3(self, player, comp, slot, target):
        if self.score(player, "magicpoint") <= 59:
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/scoreboard players add @s magicpoint 1", player)
        self.wear(player, comp, slot, 1)

    def eat_intestine(self, player, comp, slot, target):
        roll = random.random() * 8
        if roll < 7:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 10, 0, True)
        elif roll < 8:
            pass
        roll = random.random() * 3
        if roll < 2:
            self.factory.CreateEffect(player).AddEffectToEntity("nausea", 30, 0, True)
        elif roll < 3:
            pass
        roll = random.random() * 5
        if roll < 4:
            self.command.SetCommand("/damage @s 3 magic", player)
        elif roll < 5:
            pass

    def eat_iron_apple(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("absorption", 120, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 120, 0, True)

    def eat_iron_apple_enchanted(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 120, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("absorption", 120, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 60, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("health_boost", 150, 1, True)

    def use_iron_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add iron_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!iron_dagger_skill] 16 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove iron_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def attack_iron_sickle(self, player, comp, slot, target):
        roll = random.random() * 8
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 6, 0, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:iron_sickle_particle ^^^1", player)
        elif roll < 8:
            pass
        roll = random.random() * 7
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 6, 0, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:iron_sickle_particle ^^^1", player)
        elif roll < 7:
            pass

    def use_iron_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 4:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 5", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:amethyst_energy_ball", {"power": 1.2})
            self.wear(player, comp, slot, 1)

    def use_jellyfish_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 2:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 2", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:jellyfish_by_jellyfish_staff", {"power": 0.6})
            self.wear(player, comp, slot, 1)

    def eat_lamprey(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 7:
            self.factory.CreateEffect(player).AddEffectToEntity("instant_damage", 1, 1, True)
        elif roll < 10:
            pass

    def eat_lapis_apple(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 4, 6, True)
        self.factory.CreateEffect(player).AddEffectToEntity("speed", 20, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("instant_health", 1, 0, True)

    def use_lapis_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add lapis_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!lapis_dagger_skill] 13 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove lapis_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_lapis_magic_book(self, player, comp, slot, target):
        if self.score(player, "magicpoint") <= 59:
            self.command.SetCommand("/particle dec:white_star_particle ~~1~", player)
            self.command.SetCommand("/scoreboard players add @s magicpoint 1", player)

    def use_lapis_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 3:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 3", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:lapis_bullet", {"power": 0.3})
            self.wear(player, comp, slot, 1)

    def use_leaves_dagger(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 1:
            self.command.SetCommand("/playsound liquid.water @a ~~~", player)
            self.command.SetCommand("/tag @s add leaves_dagger_skill", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
            self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!leaves_dagger_skill] 7 entity_attack entity @s", player)
            self.command.SetCommand("/tag @s remove leaves_dagger_skill", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 1", player)
            self.projectiles.CreateProjectileEntity(player, "dec:poison_powder", {"power": 0.9})
            self.wear(player, comp, slot, 1)

    def use_magic_crystal(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s[scores={magicgain=0..19}] add clear_magic_crystal", player)
        self.command.SetCommand("/scoreboard players add @s[scores={magicgain=0..19},tag=clear_magic_crystal] magicgain 1", player)
        self.command.SetCommand("/tellraw @s[scores={magicgain=20..}] { \"rawtext\" : [ { \"translate\" : \"text.dec:magic_crystal_max.name\" } ] }", player)
        self.command.SetCommand("/tellraw @s[tag=clear_magic_crystal] { \"rawtext\" : [ { \"translate\" : \"text.dec:magic_crystal_magicgain_up.name\" },{ \"score\":{ \"name\": \"@s\",\"objective\": \"magicgain\" } } ] }", player)
        self.command.SetCommand("/clear @s[tag=clear_magic_crystal] dec:magic_crystal 0 1", player)
        self.command.SetCommand("/tag @s[tag=clear_magic_crystal] remove clear_magic_crystal", player)

    def eat_magic_ice_cream(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 4, 4, True)
        self.factory.CreateEffect(player).AddEffectToEntity("slowness", 4, 4, True)

    def use_magic_mask_bag(self, player, comp, slot, target):
        self.command.SetCommand("/loot give @s loot \"template/mask\"", player)
        self.command.SetCommand("/clear @s dec:magic_mask_bag 0 1", player)
        self.command.SetCommand("/playsound vault.insert_item @a ~~~", player)

    def eat_moon_jellyfish(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 7:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 5, 2, True)
        elif roll < 10:
            pass
        roll = random.random() * 4
        if roll < 3:
            self.factory.CreateEffect(player).AddEffectToEntity("instant_damage", 1, 0, True)
        elif roll < 4:
            pass

    def eat_muddy_fish(self, player, comp, slot, target):
        roll = random.random() * 2
        if roll < 1:
            self.factory.CreateEffect(player).AddEffectToEntity("slowness", 10, 0, True)
        elif roll < 2:
            pass

    def use_natural_spear(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 9:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 9", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:son_of_nature", {"power": 1})
            self.wear(player, comp, slot, 1)

    def use_netherite_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add netherite_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!netherite_dagger_skill] 22 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove netherite_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def attack_netherite_sickle(self, player, comp, slot, target):
        roll = random.random() * 7
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 9, 0, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:netherite_sickle_particle ^^^1", player)
        elif roll < 7:
            pass
        roll = random.random() * 5
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 9, 1, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:netherite_sickle_particle ^^^1", player)
        elif roll < 5:
            pass

    def use_night_sword(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 25 and ((self.factory.CreateTime(api.GetLevelId()).GetTime() % 24000 / 24000.0) > 0.25 and (self.factory.CreateTime(api.GetLevelId()).GetTime() % 24000 / 24000.0) < 0.75):
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 25", player)
            for _ in range(3):
                self.projectiles.CreateProjectileEntity(player, "dec:nightmare_spore", {"power": 3.2})
            for _ in range(7):
                self.projectiles.CreateProjectileEntity(player, "dec:nightmare_spore", {"power": 4})
            for _ in range(5):
                self.projectiles.CreateProjectileEntity(player, "dec:nightmare_spore", {"power": 4.8})
            self.wear(player, comp, slot, 2)
        if self.score(player, "magicpoint") > 14 and ((self.factory.CreateTime(api.GetLevelId()).GetTime() % 24000 / 24000.0) <= 0.25 or (self.factory.CreateTime(api.GetLevelId()).GetTime() % 24000 / 24000.0) >= 0.75):
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 14", player)
            self.command.SetCommand("/effect @s invisibility 3", player)
            for _ in range(3):
                self.projectiles.CreateProjectileEntity(player, "dec:nightmare_spore", {"power": 0.4})
            for _ in range(7):
                self.projectiles.CreateProjectileEntity(player, "dec:nightmare_spore", {"power": 0.8})
            for _ in range(5):
                self.projectiles.CreateProjectileEntity(player, "dec:nightmare_spore", {"power": 1.2})
            self.wear(player, comp, slot, 1)

    def use_nightmare(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 10:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 10", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:nightmare_ray", {"power": 0.7})
            self.wear(player, comp, slot, 1)

    def eat_pink_jellyfish(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 7:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 5, 3, True)
        elif roll < 10:
            pass

    def use_poison_bag(self, player, comp, slot, target):
        self.command.SetCommand("/playsound mob.snowgolem.shoot @a ~~~", player)
        self.command.SetCommand("/clear @s dec:poison_bag 0 1", player)
        for _ in range(20):
            self.projectiles.CreateProjectileEntity(player, "dec:poison_powder", {"power": 0.9})

    def eat_poison_fish(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 9:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 5, 3, True)
        elif roll < 10:
            pass

    def eat_poison_gland(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("poison", 20, 4, True)

    def eat_pollution_algae(self, player, comp, slot, target):
        roll = random.random() * 2
        if roll < 1:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 10, 0, True)
        elif roll < 2:
            pass
        roll = random.random() * 2
        if roll < 1:
            self.factory.CreateEffect(player).AddEffectToEntity("nausea", 30, 0, True)
        elif roll < 2:
            pass
        roll = random.random() * 2
        if roll < 1:
            self.factory.CreateEffect(player).AddEffectToEntity("wither", 10, 0, True)
        elif roll < 2:
            pass

    def use_radiate_spreader(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 8:
            self.command.SetCommand("/playsound liquid.water @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 8", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            for _ in range(3):
                self.projectiles.CreateProjectileEntity(player, "dec:radiate_cloud", {"power": 0.4})
            self.wear(player, comp, slot, 1)

    def use_radiate_sword(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 2:
            self.command.SetCommand("/playsound liquid.water @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 2", player)
            self.projectiles.CreateProjectileEntity(player, "dec:radiate_fog", {"power": 0.4})
            self.wear(player, comp, slot, 1)

    def use_rapier(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.dash(player, 3)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)

    def attack_rapier(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 4:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.dash(player, 3)
            self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        if self.score(player, "skill_count") < 5:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_red_bag(self, player, comp, slot, target):
        self.command.SetCommand("/loot give @s loot \"items/red_bag\"", player)
        self.command.SetCommand("/clear @s dec:red_bag 0 1", player)
        self.command.SetCommand("/playsound vault.insert_item @a ~~~", player)

    def use_red_gem(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s[scores={maxmagic=40..58}] add clear_red_gem", player)
        self.command.SetCommand("/tellraw @s[scores={maxmagic=20..38}] { \"rawtext\" : [ { \"translate\" : \"text.dec:red_gem_not_enough.name\" } ] }", player)
        self.command.SetCommand("/tellraw @s[scores={maxmagic=58..}] { \"rawtext\" : [ { \"translate\" : \"text.dec:red_gem_max.name\" } ] }", player)
        self.command.SetCommand("/scoreboard players add @s[tag=clear_red_gem] maxmagic 2", player)
        self.command.SetCommand("/tellraw @s[tag=clear_red_gem] { \"rawtext\" : [ { \"translate\" : \"text.dec:red_gem_magic_up.name\" },{ \"score\":{ \"name\": \"@s\",\"objective\": \"maxmagic\" } } ] }", player)
        self.command.SetCommand("/clear @s[tag=clear_red_gem] dec:red_gem 0 1", player)
        self.command.SetCommand("/tag @s[tag=clear_red_gem] remove clear_red_gem", player)

    def eat_redstone_apple(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("absorption", 120, 0, True)

    def eat_redstone_apple_enchanted(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("absorption", 180, 2, True)
        self.factory.CreateEffect(player).AddEffectToEntity("night_vision", 120, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("regeneration", 180, 0, True)

    def eat_resistance_potion(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("resistance", 300, 0, True)

    def eat_rice_wine(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 3:
            self.factory.CreateEffect(player).AddEffectToEntity("nausea", 60, 0, True)
        elif roll < 10:
            pass

    def use_scale_sword(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 6 and self.in_water(player):
            self.command.SetCommand("/tag @s add vortex_skill", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/effect @s conduit_power 10", player)
            self.command.SetCommand("/effect @e[tag=!vortex_skill,type=!item,r=3] poison 7 0", player)
            self.command.SetCommand("/damage @e[tag=!vortex_skill,type=!item,r=3] 12 drowning entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.sword_charge", player)
            self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
            self.command.SetCommand("/tag @s remove vortex_skill", player)
            self.command.SetCommand("/scoreboard players remove @s[scores={magicpoint=6..}] magicpoint 6", player)
            self.wear(player, comp, slot, 1)
        if self.score(player, "magicpoint") > 10 and not self.in_water(player):
            self.command.SetCommand("/tag @s add vortex_skill", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/effect @e[tag=!vortex_skill,type=!item,r=3] poison 3 0", player)
            self.command.SetCommand("/damage @e[tag=!vortex_skill,type=!item,r=3] 8 drowning entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.sword_charge", player)
            self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
            self.command.SetCommand("/tag @s remove vortex_skill", player)
            self.command.SetCommand("/scoreboard players remove @s[scores={magicpoint=10..}] magicpoint 10", player)
            self.wear(player, comp, slot, 2)

    def attack_scale_sword(self, player, comp, slot, target):
        if self.in_water(player):
            roll = random.random() * 2
            if roll < 1:
                self.command.SetCommand("/tag @e[c=1,hasitem={item=dec:scale_sword,location=slot.weapon.mainhand},type=!item,r=4] add scale_sword_skill", target)
                self.command.SetCommand("/damage @e[r=3,tag=!scale_sword_skill,type=!item] 10 drowning entity @e[c=1,tag=scale_sword_skill]", target)
                self.command.SetCommand("/tag @e[r=6] remove scale_sword", target)
                self.command.SetCommand("/particle dec:bubble_spurt_middle_particle ~~~", target)
                self.command.SetCommand("/effect @s conduit_power 10", player)
            elif roll < 2:
                pass

    def eat_sea_urchin(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("poison", 5, 1, True)

    def eat_snailfish(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 8:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 20, 1, True)
        elif roll < 10:
            pass

    def use_snowball_magic_book(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 2:
            self.command.SetCommand("/playsound dig.snow @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 2", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:frozen_energy_ball", {"power": 0.8})
            self.wear(player, comp, slot, 1)

    def use_soul_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 3:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 3", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:concentrated_soul_bullet", {"power": 0.9})
            self.wear(player, comp, slot, 1)

    def use_spider_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 1:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 1", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:friendly_spider", {"power": 1})
            self.wear(player, comp, slot, 1)

    def use_spurt_egg(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s[tag=hpl4] add uptohpl5", player)
        self.command.SetCommand("/tag @s[tag=uptohpl5] add hpl5", player)
        self.command.SetCommand("/tag @s[tag=uptohpl5] remove hpl4", player)
        self.command.SetCommand("/tellraw @s[tag=uptohpl5] { \"rawtext\" : [ { \"translate\" : \"text.dec:uptohpl5.name\" } ] }", player)
        self.command.SetCommand("/tag @s[tag=hpl5,tag=!uptohpl5] add uptohpl6", player)
        self.command.SetCommand("/tag @s[tag=uptohpl6] add hpl6", player)
        self.command.SetCommand("/tag @s[tag=uptohpl6] remove hpl5", player)
        self.command.SetCommand("/tellraw @s[tag=uptohpl6] { \"rawtext\" : [ { \"translate\" : \"text.dec:uptohpl6.name\" } ] }", player)
        self.command.SetCommand("/clear @s[tag=uptohpl5] dec:spurt_egg 0 1", player)
        self.command.SetCommand("/clear @s[tag=uptohpl6] dec:spurt_egg 0 1", player)
        self.command.SetCommand("/tag @s[tag=uptohpl5] remove uptohpl5", player)
        self.command.SetCommand("/tag @s[tag=uptohpl6] remove uptohpl6", player)

    def use_star_sword(self, player, comp, slot, target):
        if self.score(player, "magicpoint") < 15:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        if self.score(player, "magicpoint") >= 15:
            if self.score(player, "skill_count") < 12:
                self.command.SetCommand("/scoreboard players add @s skill_count 1", player)
            if self.score(player, "skill_count") == 4 or self.score(player, "skill_count") == 8:
                self.command.SetCommand("/particle dec:fire_powering_particle ~~0.5~", player)
                self.command.SetCommand("/playsound fire.fire @a ~~~ 0.3", player)
                self.command.SetCommand("/playanimation @s animation.humanoid.sword_charge", player)
            if self.score(player, "skill_count") == 12:
                self.command.SetCommand("/particle dec:fire_powering_particle ~~0.5~", player)
                self.command.SetCommand("/playsound fire.fire @a ~~~ 1.4", player)
                self.command.SetCommand("/playsound mob.blaze.shoot @a ~~~", player)
                self.command.SetCommand("/playanimation @s animation.humanoid.sword_use", player)
                self.command.SetCommand("/scoreboard players remove @s[scores={magicpoint=15..}] magicpoint 15", player)
                self.projectiles.CreateProjectileEntity(player, "dec:spots_by_sword", {"power": 0.3})
                self.projectiles.CreateProjectileEntity(player, "dec:spots_by_sword", {"power": 0.6})
                self.projectiles.CreateProjectileEntity(player, "dec:spots_by_sword", {"power": 0.75})
                self.projectiles.CreateProjectileEntity(player, "dec:spots_by_sword", {"power": 1.35})
                self.projectiles.CreateProjectileEntity(player, "dec:spots_by_sword", {"power": 2.1})
                self.projectiles.CreateProjectileEntity(player, "dec:spots_by_sword", {"power": 3})
                self.wear(player, comp, slot, 1)
            if self.score(player, "skill_count") >= 12:
                self.command.SetCommand("/scoreboard players set @s skill_count 0", player)

    def use_steel_battleaxe(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.command.SetCommand("/tag @s add steel_battleaxe_skill", player)
        self.command.SetCommand("/particle dec:steel_battleaxe_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:steel_battleaxe_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:steel_battleaxe_ring_particle ~~0.5~", player)
        self.command.SetCommand("/damage @e[tag=!steel_battleaxe_skill,type=!item,x=~,y=~,z=~1,r=1.3] 8 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!steel_battleaxe_skill,type=!item,x=~,y=~,z=~-1,r=1.3] 8 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!steel_battleaxe_skill,type=!item,x=~1,y=~,z=~,r=1.3] 8 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!steel_battleaxe_skill,type=!item,x=~-1,y=~,z=~,r=1.3] 8 entity_attack entity @s", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.rolling", player)
        self.command.SetCommand("/tag @s remove steel_battleaxe_skill", player)

    def attack_steel_battleaxe(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 3:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add steel_battleaxe_skill", player)
            self.command.SetCommand("/particle dec:steel_battleaxe_ring_particle ~~0.5~", player)
            self.command.SetCommand("/particle dec:steel_battleaxe_ring_particle ~~0.5~", player)
            self.command.SetCommand("/damage @e[tag=!steel_battleaxe_skill,type=!item,x=~,y=~,z=~1,r=1.3] 5 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!steel_battleaxe_skill,type=!item,x=~,y=~,z=~-1,r=1.3] 5 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!steel_battleaxe_skill,type=!item,x=~1,y=~,z=~,r=1.3] 5 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!steel_battleaxe_skill,type=!item,x=~-1,y=~,z=~,r=1.3] 5 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.rolling", player)
            self.command.SetCommand("/tag @s remove steel_battleaxe_skill", player)
        if self.score(player, "skill_count") < 4:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_steel_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add steel_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!steel_dagger_skill] 18 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove steel_dagger_skills", player)
        self.wear(player, comp, slot, 1)

    def attack_steel_sickle(self, player, comp, slot, target):
        roll = random.random() * 8
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("slowness", 6, 0, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:steel_sickle_particle ^^^1", player)
        elif roll < 8:
            pass
        roll = random.random() * 7
        if roll < 1:
            self.factory.CreateEffect(target).AddEffectToEntity("weakness", 7, 1, True)
            self.command.SetCommand("/playanimation @s animation.humanoid.vertical_direction_brandish", player)
            self.command.SetCommand("/particle dec:steel_sickle_particle ^^^1", player)
        elif roll < 7:
            pass

    def use_stone_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add stone_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!stone_dagger_skill] 13 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove stone_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_storm_battleaxe(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.command.SetCommand("/tag @s add storm_battleaxe_skill", player)
        self.command.SetCommand("/particle dec:bubble_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:bubble_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:bubble_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:bubble_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:bubble_ring_particle ~~0.5~", player)
        self.command.SetCommand("/particle dec:bubble_ring_particle ~~0.5~", player)
        self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~,y=~,z=~2,r=2] 10 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~,y=~,z=~-2,r=2] 10 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~2,y=~,z=~,r=2] 10 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~-2,y=~,z=~,r=2] 10 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~1,y=~,z=~1,r=2] 10 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~-1,y=~,z=~1,r=2] 10 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~1,y=~,z=~-1,r=2] 10 entity_attack entity @s", player)
        self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~-1,y=~,z=~-1,r=2] 10 entity_attack entity @s", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.rolling", player)
        self.command.SetCommand("/tag @s remove storm_battleaxe_skill", player)

    def attack_storm_battleaxe(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 2:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add storm_battleaxe_skill", player)
            self.command.SetCommand("/particle dec:bubble_ring_particle ~~0.5~", player)
            self.command.SetCommand("/particle dec:bubble_ring_particle ~~0.5~", player)
            self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~,y=~,z=~2,r=2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~,y=~,z=~-2,r=2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~2,y=~,z=~,r=2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~-2,y=~,z=~,r=2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~1,y=~,z=~1,r=2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~-1,y=~,z=~1,r=2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~1,y=~,z=~-1,r=2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/damage @e[tag=!storm_battleaxe_skill,type=!item,x=~-1,y=~,z=~-1,r=2] 4 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.rolling", player)
            self.command.SetCommand("/tag @s remove storm_battleaxe_skill", player)
        if self.score(player, "skill_count") < 3:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_storm_giant_sword(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 3:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 3", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:storm_energy_a", {"power": 0.08})
            self.projectiles.CreateProjectileEntity(player, "dec:storm_energy_b", {"power": 0.1})
            self.projectiles.CreateProjectileEntity(player, "dec:storm_energy", {"power": 0.2})
            self.projectiles.CreateProjectileEntity(player, "dec:storm_energy_d", {"power": 0.3})
            self.wear(player, comp, slot, 1)

    def use_storm_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 9:
            self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 9", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:storm_fuse", {"power": 3})
            self.wear(player, comp, slot, 1)

    def eat_sword_fish(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("strength", 150, 1, True)

    def use_sword_of_deep(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 4:
            self.command.SetCommand("/particle dec:deep_range_particle ~~~", player)
            self.command.SetCommand("/tag @s add sword_of_deep_skill", player)
            self.command.SetCommand("/effect @e[r=4,tag=!sword_of_deep_skill] wither 10 1", player)
            self.command.SetCommand("/tag @s remove sword_of_deep_skill", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 4", player)
            self.wear(player, comp, slot, 1)

    def use_sword_of_guard(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 1:
            self.command.SetCommand("/scoreboard players remove @s magicpoint 1", player)
            self.command.SetCommand("/effect @s resistance 5 0", player)
            self.wear(player, comp, slot, 1)

    def attack_sword_of_halloween(self, player, comp, slot, target):
        roll = random.random() * 5
        if roll < 1:
            self.command.SetCommand("/summon dec:pumpkin_bomb ~~~", target)
            self.command.SetCommand("/particle dec:bat_spurt_particle ~~0.5~", target)
        elif roll < 5:
            pass

    def use_the_blade(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.command.SetCommand("/tag @s add the_blade_skill", player)
        self.command.SetCommand("/particle dec:the_blade_particle ^^^1", player)
        self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!the_blade_skill,type=!item,r=1.3] 3 entity_attack entity @s", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
        self.command.SetCommand("/tag @s remove the_blade_skill", player)

    def attack_the_blade(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 3:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.command.SetCommand("/tag @s add the_blade_skill", player)
            self.command.SetCommand("/particle dec:the_blade_particle ^^^1", player)
            self.command.SetCommand("/execute positioned ^^^1 run damage @e[tag=!the_blade_skill,type=!item,r=1.3] 3 entity_attack entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.brandish", player)
            self.command.SetCommand("/tag @s remove the_blade_skill", player)
        if self.score(player, "skill_count") < 4:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_the_imperial_sword(self, player, comp, slot, target):
        if self.score(player, "magicpoint") < 15:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        if self.score(player, "magicpoint") >= 15:
            if self.score(player, "skill_count") < 16:
                self.command.SetCommand("/scoreboard players add @s skill_count 1", player)
            if self.score(player, "skill_count") == 8:
                self.command.SetCommand("/effect @s strength 5 1", player)
                self.command.SetCommand("/effect @s resistance 2 2", player)
                self.command.SetCommand("/effect @e[r=5,rm=2] slowness 1 255", player)
                self.command.SetCommand("/particle dec:frozen_shield_particle ~~~", player)
                self.command.SetCommand("/scoreboard players remove @s magicpoint 15", player)
                self.command.SetCommand("/playanimation @s animation.humanoid.sword_use", player)
                self.wear(player, comp, slot, 1)
            if self.score(player, "skill_count") == 16:
                self.command.SetCommand("/effect @s strength 5 2", player)
                self.command.SetCommand("/effect @s resistance 2 3", player)
                self.command.SetCommand("/effect @e[r=5,rm=2] slowness 2 255", player)
                self.command.SetCommand("/particle dec:frozen_shield_particle ~~~", player)
                self.command.SetCommand("/particle dec:frozen_shield_particle ~~~", player)
                self.command.SetCommand("/scoreboard players remove @s magicpoint 15", player)
                self.command.SetCommand("/playanimation @s animation.humanoid.sword_use", player)
                self.wear(player, comp, slot, 1)
            if self.score(player, "skill_count") >= 16:
                self.command.SetCommand("/scoreboard players set @s skill_count 0", player)

    def use_thunder_rapier(self, player, comp, slot, target):
        self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
        self.sustain(player, "thunder_rapier_skill", 7, "lightning")
        self.command.SetCommand("/scriptevent dec:sustain_particle dec:thunder_wake_particle;20;1", player)
        self.dash(player, 3.4)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)

    def attack_thunder_rapier(self, player, comp, slot, target):
        if self.score(player, "skill_count") > 4:
            self.command.SetCommand("/scoreboard players set @s skill_count 0", player)
            self.sustain(player, "thunder_rapier_skill", 15, "lightning")
            self.command.SetCommand("/scriptevent dec:sustain_particle dec:thunder_wake_particle;20;1", player)
            self.dash(player, 3)
            self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        if self.score(player, "skill_count") < 5:
            self.command.SetCommand("/scoreboard players add @s skill_count 1", player)

    def use_thunder_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 15:
            self.command.SetCommand("/playsound fire.fire @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 15", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:thunder_ball", {"power": 1.2})
            self.wear(player, comp, slot, 1)

    def use_unknow_book(self, player, comp, slot, target):
        roll = random.random() * 12
        if roll < 1:
            self.read_page(player)
            self.command.SetCommand("/replaceitem entity @s slot.weapon.mainhand 0 book", player)
        elif roll < 4:
            self.read_page(player)
            self.read_page(player)
            self.command.SetCommand("/replaceitem entity @s slot.weapon.mainhand 0 book", player)
        elif roll < 8:
            self.read_page(player)
            self.read_page(player)
            self.read_page(player)
            self.command.SetCommand("/replaceitem entity @s slot.weapon.mainhand 0 book", player)
        elif roll < 11:
            self.read_page(player)
            self.read_page(player)
            self.read_page(player)
            self.read_page(player)
            self.command.SetCommand("/replaceitem entity @s slot.weapon.mainhand 0 book", player)
        elif roll < 12:
            self.read_page(player)
            self.read_page(player)
            self.read_page(player)
            self.read_page(player)
            self.read_page(player)
            self.command.SetCommand("/replaceitem entity @s slot.weapon.mainhand 0 book", player)

    def eat_uranium_apple(self, player, comp, slot, target):
        self.factory.CreateEffect(player).AddEffectToEntity("hunger", 10, 1, True)
        self.factory.CreateEffect(player).AddEffectToEntity("poison", 10, 2, True)
        self.factory.CreateEffect(player).AddEffectToEntity("strength", 10, 7, True)
        self.factory.CreateEffect(player).AddEffectToEntity("nausea", 10, 0, True)
        self.factory.CreateEffect(player).AddEffectToEntity("slowness", 10, 2, True)

    def use_village_guardian(self, player, comp, slot, target):
        if comp.GetItemDurability(self.pos, slot) > 100 and self.score(player, "magicpoint") > 19:
            self.wear(player, comp, slot, 70)
            self.command.SetCommand("/execute if entity @e[family=boss,r=64] run tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:village_guardian_fail_boss.name\" } ] }", player)
            self.command.SetCommand("/execute unless entity @e[family=boss,r=64] unless entity @s[rxm=-90,rx=-80] run tellraw @s { \"rawtext\" : [ { \"translate\" : \"text.dec:village_guardian_fail_rotate.name\" } ] }", player)
            self.command.SetCommand("/execute unless entity @e[family=boss,r=64] run tag @s[rxm=-90,rx=-80] add village_guardian_skill", player)
            self.command.SetCommand("/execute if entity @s[tag=village_guardian_skill] run summon dec:village_portal ~~~", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.rise_one_hand", player)
            self.command.SetCommand("/scoreboard players remove @s[tag=village_guardian_skill] magicpoint 19", player)
            self.command.SetCommand("/tag @s remove village_guardian_skill", player)

    def attack_village_guardian(self, player, comp, slot, target):
        self.command.SetCommand("/effect @e[family=villager,r=4] regeneration 10 0", target)
        self.command.SetCommand("/particle dec:village_portal_seep_particle ~~~", target)

    def use_void_whispering_dagger(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 4:
            self.command.SetCommand("/playsound mob.snowgolem.shoot @a ~~~", player)
            self.command.SetCommand("/tag @s add void_whispering_dagger_skill", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
            self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!void_whispering_dagger_skill] 15 entity_attack entity @s", player)
            self.command.SetCommand("/tag @s remove void_whispering_dagger_skill", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 4", player)
            self.projectiles.CreateProjectileEntity(player, "dec:void_whispering_dagger", {"power": 1.5})
            self.wear(player, comp, slot, 1)

    def use_vortex(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 7 and self.in_water(player):
            self.command.SetCommand("/tag @s add vortex_skill", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/effect @s conduit_power 5", player)
            self.command.SetCommand("/effect @e[tag=!vortex_skill,type=!item,r=3] poison 5 0", player)
            self.command.SetCommand("/damage @e[tag=!vortex_skill,type=!item,r=3] 10 drowning entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.sword_charge", player)
            self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
            self.command.SetCommand("/tag @s remove vortex_skill", player)
            self.command.SetCommand("/scoreboard players remove @s[scores={magicpoint=7..}] magicpoint 7", player)
            self.wear(player, comp, slot, 1)
        if self.score(player, "magicpoint") > 11 and not self.in_water(player):
            self.command.SetCommand("/tag @s add vortex_skill", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/particle dec:bubble_vortex_particle ~~-0.1~", player)
            self.command.SetCommand("/effect @e[tag=!vortex_skill,type=!item,r=3] poison 2 0", player)
            self.command.SetCommand("/damage @e[tag=!vortex_skill,type=!item,r=3] 7 drowning entity @s", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.sword_charge", player)
            self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
            self.command.SetCommand("/tag @s remove vortex_skill", player)
            self.command.SetCommand("/scoreboard players remove @s[scores={magicpoint=11..}] magicpoint 11", player)
            self.wear(player, comp, slot, 2)

    def use_wave_magic_book(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 9:
            self.command.SetCommand("/playsound conduit.activate @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 9", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            for _ in range(3):
                self.projectiles.CreateProjectileEntity(player, "dec:wave_energy", {"power": 0.6})
            self.wear(player, comp, slot, 1)

    def use_wind_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add wind_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!wind_dagger_skill] 15 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove wind_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_wind_of_shadow(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 10:
            self.command.SetCommand("/effect @s invisibility 3 0 true", player)
            self.command.SetCommand("/effect @s speed 3 2 true", player)
            self.command.SetCommand("/particle dec:ender_spurt_particle ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 10", player)
            self.wear(player, comp, slot, 1)

    def use_wooden_dagger(self, player, comp, slot, target):
        self.command.SetCommand("/tag @s add wooden_dagger_skill", player)
        self.command.SetCommand("/playanimation @s animation.humanoid.sprint", player)
        self.command.SetCommand("/execute positioned ^^^0.8 run damage @e[type=!item,x=~-0.3,y=~-0.4,z=~-0.3,dx=0.6,dy=2,dz=0.6,tag=!wooden_dagger_skill] 12 entity_attack entity @s", player)
        self.command.SetCommand("/tag @s remove wooden_dagger_skill", player)
        self.wear(player, comp, slot, 1)

    def use_wooden_enchant_book(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 5:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/particle dec:summon_staff_spawn ^^1.6^1.3", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 5", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:ghost_wooden_sword", {"power": 1})
            self.wear(player, comp, slot, 1)

    def use_wooden_staff(self, player, comp, slot, target):
        if self.score(player, "magicpoint") > 2:
            self.command.SetCommand("/playsound break.amethyst_block @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 2", player)
            self.command.SetCommand("/playanimation @s animation.humanoid.staff_use", player)
            self.projectiles.CreateProjectileEntity(player, "dec:energy_ball", {"power": 0.9})
            self.wear(player, comp, slot, 1)

    def eat_yellow_jellyfish(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 7:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 5, 2, True)
        elif roll < 10:
            pass

    def eat_zombie_brain(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 9:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 15, 0, True)
        elif roll < 10:
            pass
        roll = random.random() * 2
        if roll < 1:
            self.factory.CreateEffect(player).AddEffectToEntity("nausea", 20, 0, True)
        elif roll < 2:
            pass

    def eat_zombie_fish(self, player, comp, slot, target):
        roll = random.random() * 10
        if roll < 3:
            self.factory.CreateEffect(player).AddEffectToEntity("poison", 10, 0, True)
        elif roll < 10:
            pass
        roll = random.random() * 4
        if roll < 1:
            self.factory.CreateEffect(player).AddEffectToEntity("hunger", 30, 0, True)
        elif roll < 4:
            pass

    def in_water(self, player):
        x, y, z = self.factory.CreatePos(player).GetFootPos()
        dim = self.factory.CreateDimension(player).GetEntityDimensionId()
        block = self.factory.CreateBlockInfo(api.GetLevelId()).GetBlockNew(
            (int(x // 1), int(y // 1), int(z // 1)), dim)
        return block and block.get("name") in ("minecraft:water", "minecraft:flowing_water")

    # 按背包槽位寻找第一种可用弹药，弹弓的两种弹药不能同时消耗。
    def fire(self, player, comp, slot, ammo, volleys):
        for index in range(36):
            stack = comp.GetPlayerItem(self.pos, index, True)
            if not stack:
                continue
            name = stack.get("newItemName") or stack.get("itemName")
            if name not in ammo:
                continue
            comp.SetInvItemNum(index, stack["count"] - 1)
            for speed, spread, count in volleys:
                for _ in range(count):
                    self.projectiles.CreateProjectileEntity(player, ammo[name],
                        {"power": speed, "uncertainty": spread})
            self.wear(player, comp, slot, 1)
            sound = "random.explode" if len(ammo) == 1 else "mob.snowgolem.shoot"
            self.command.SetCommand("/playsound " + sound + " @a ~~~", player)
            break

    def use_bomber(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:bomber_bullet":"dec:fake_fireball"}, [[3,5,3]])

    def use_catapult(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:small_stone":"dec:bullet_by_catapult_normal","dec:exploding_pellets":"dec:bullet_by_catapult_explode"}, [[0.9,3,1]])

    def use_everlasting_winter_flintlock(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:flintlock_bullet":"dec:bullet_by_everlasting_winter_flintlock"}, [[6,0,1],[5,0.5,2]])

    def use_flintlock_pro(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:flintlock_bullet":"dec:bullet_by_flintlock_pro"}, [[5.4,0,1],[4.8,3,2]])

    def use_flintlock(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:flintlock_bullet":"dec:bullet_by_flintlock"}, [[5,0.1,1],[4.3,3,2]])

    def use_ghost_flintlock(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:flintlock_bullet":"dec:bullet_by_ghost_flintlock"}, [[7.2,0,1]])

    def use_lava_flintlock(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:flintlock_bullet":"dec:bullet_by_lava_flintlock"}, [[4.8,6,4]])

    def use_short_flintlock(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:flintlock_bullet":"dec:bullet_by_flintlock"}, [[4.8,10,2]])

    def use_star_flintlock(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:flintlock_bullet":"dec:bullet_by_star_flintlock"}, [[5,4,5]])

    def use_storm_flintlock(self, player, comp, slot, target):
        self.fire(player, comp, slot, {"dec:flintlock_bullet":"dec:bullet_by_storm_flintlock"}, [[4.2,0,1],[3,3,2]])

    def release(self, event):
        # 提前松手不触发蓄力完成效果。读回选中槽，避免扣到切换后的装备。
        if event.get("cancel"):
            return
        name = (event.get("itemDict") or {}).get("newItemName")
        if name not in ("dec:warden_sword", "dec:wind_of_shadow"):
            return
        player = event["playerId"]
        comp = self.factory.CreateItem(player)
        slot = comp.GetSelectSlotId()
        stack = comp.GetPlayerItem(self.pos, slot, True) or {}
        if stack.get("newItemName") != name:
            return
        ticks = event.get("maxUseDuration", 0) - event.get("durationLeft", 0)
        if name == "dec:warden_sword" and ticks >= 30 and self.score(player, "magicpoint") >= 20:
            self.command.SetCommand("/playsound mob.warden.roar @a ~~~", player)
            effects = self.factory.CreateEffect(player)
            for effect, seconds, level in (("blindness",10,0), ("darkness",30,0),
                                           ("strength",8,0), ("speed",8,1), ("resistance",8,1)):
                effects.AddEffectToEntity(effect, seconds, level, True)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 20", player)
            self.wear(player, comp, slot, 1)
        if name == "dec:wind_of_shadow" and ticks >= 60:
            self.command.SetCommand("/particle dec:ender_bomb_particle ~~~", player)
            self.command.SetCommand("/tag @s add wind_of_shadow_skill", player)
            self.command.SetCommand("/damage @e[type=!item,r=4,tag=!wind_of_shadow_skill] 11 magic entity @s", player)
            self.command.SetCommand("/tag @s remove wind_of_shadow_skill", player)
            self.command.SetCommand("/playsound random.explode @a ~~~", player)
            self.wear(player, comp, slot, 1)

    def read_page(self, player):
        number = self.score(player, "unknow_book") + 1
        self.command.SetCommand("/scoreboard players set @s unknow_book %d" % number, player)
        page = PAGES.get(str(number))
        if page:
            for line in page["lines"]:
                self.command.SetCommand(u"/tell @s " + line, player)
            for gift in page["rewards"]:
                self.command.SetCommand("/give @s %s %d" % (gift["item"], gift["count"]), player)

    def totems(self, player):
        comp = self.factory.CreateItem(player)
        positions = api.GetMinecraftEnum().ItemPosType
        held = set((comp.GetPlayerItem(pos, slot, True) or {}).get("newItemName")
                   for pos, slot in ((self.pos, comp.GetSelectSlotId()), (positions.OFFHAND, 0)))
        if self.tick % 200 == 0 and "dec:gingerbread_totem" in held and self.score(player, "magicpoint") >= 5:
            self.command.SetCommand("/summon dec:gingerbread_man_by_totem", player)
            self.command.SetCommand("/playsound random.eat @a ~~~", player)
            self.command.SetCommand("/scoreboard players remove @s magicpoint 5", player)
        if self.tick % 600 == 0:
            if "dec:ocean_totem" in held and self.score(player, "magicpoint") >= 15:
                self.command.SetCommand("/effect @s water_breathing 30", player)
                self.command.SetCommand("/scoreboard players remove @s magicpoint 15", player)
            if "dec:fire_totem" in held and self.score(player, "magicpoint") >= 20:
                self.command.SetCommand("/effect @s fire_resistance 29", player)
                self.command.SetCommand("/scoreboard players remove @s magicpoint 15", player)
        if "dec:energy_totem" in held and self.score(player, "magicpoint") < 20:
            self.command.SetCommand("/scoreboard players add @s magicpoint 1", player)
