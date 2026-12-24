"""离线执行项目自带的网易物品方法，验证打包后的参数和跨刻状态。"""
from types import ModuleType, SimpleNamespace
from unittest.mock import Mock, patch
import random
import sys


def module(name):
    mod = ModuleType(name)
    sys.modules[name] = mod
    return mod


api = module("mod.server.extraServerApi")
module("mod").server = module("mod.server")
sys.modules["mod.server"].extraServerApi = api
module("rimeweave_dec")
module("rimeweave_dec.story").PAGES = {}
module("rimeweave_dec.nuke").RINGS = [[257]]
import json
from pathlib import Path
module("rimeweave_dec.quests").QUESTS = json.loads(
    (Path(__file__).resolve().parents[1] / "src/generated/quests.json").read_text(encoding="utf8"))
import zipfile
with zipfile.ZipFile(Path(__file__).resolve().parents[1] / "dist/dec-1.10.1-netease-rules.zip") as pack:
    timers = pack.read("behavior_pack/rimeweave_dec/cooldowns.py").decode("utf8")
equipment, cooldowns = json.loads(json.loads(timers.split("json.loads(")[1].strip()[:-1]))
timing = module("rimeweave_dec.cooldowns")
timing.EQUIPMENT, timing.COOLDOWNS = equipment, cooldowns
skills = module("rimeweave_dec.skills")
skills.__package__ = "rimeweave_dec"
exec(compile(sys.stdin.buffer.read(), "skills.py", "exec"), skills.__dict__)
api.GetMinecraftEnum = lambda: SimpleNamespace(
    ItemPosType=SimpleNamespace(INVENTORY=0, OFFHAND=1, ARMOR=2),
    GameType=SimpleNamespace(Creative=1),
    AttrType=SimpleNamespace(HEALTH=0),
)
api.GetPlayerList = lambda: ["p"]
api.GetLevelId = lambda: "level"
api.GetEngineNamespace = lambda: "Minecraft"
api.GetEngineSystemName = lambda: "Engine"
factory = Mock()
api.GetEngineCompFactory = lambda: factory
game = skills.Skills(Mock())
game.game.GetPlayerGameType.return_value = 0
stack = factory.CreateItem.return_value
stack.GetSelectSlotId.return_value = 2
stack.GetItemDurability.return_value = 30
shots = game.projectiles.CreateProjectileEntity
assert len(game.missiles) == 26
for mana in (19, 20):
    game.ready_at.clear()  # 两次独立的魔力边界场景
    game.scores.GetPlayerScore.return_value = mana
    game.use({"playerId": "p", "itemDict": {"newItemName": "dec:absolute_zero"}})
    assert shots.call_count == (0 if mana == 19 else 5)
stack.SetItemDurability.assert_called_once_with(0, 2, 29)
shots.assert_called_with("p", "dec:blizzard_energy", {"power": 0.05})
game.eat({"playerId": "p", "itemDict": {"newItemName": "dec:apple_juice"}})
factory.CreateEffect.return_value.AddEffectToEntity.assert_called_once_with("regeneration", 20, 1, True)

shots.reset_mock()
stack.GetPlayerItem.side_effect = lambda pos, slot, full: {
    "newItemName": "dec:diamond_ring" if pos else "dec:amethyst_dart"
}
with patch.object(random, "random", return_value=0.1):
    for _ in range(2):
        game.use({"playerId": "p", "itemDict": {"newItemName": "dec:amethyst_dart"}})
    assert shots.call_count == 1
    for _ in range(3):
        game.update()
    assert shots.call_count == 1
    game.update()
    assert shots.call_count == 2
    shots.assert_called_with("p", "dec:stream_energy_ball", {"power": 0.8})
    stack.SetItemDurability.assert_called_with(1, 0, 29)
    stack.GetSelectSlotId.return_value = 3
    game.update()
    game.command.SetCommand.assert_called_with("/scoreboard players set @s skill_count 0", "p")
    api.GetPlayerList = lambda: []
    game.update()
    assert not game.hands and not game.ring_until

# 两名玩家共享目标。未抵达时不会发奖励，边界内只结算一次。
saved = {}
factory.CreateExtraData.return_value.GetExtraData.side_effect = saved.get
factory.CreateExtraData.return_value.SetExtraData.side_effect = lambda key, value: saved.__setitem__(key, value)
position = factory.CreatePos.return_value.GetFootPos
game.command.SetCommand.reset_mock()
with patch.object(random, "random", return_value=0.5):
    position.return_value = (0, 64, 0)
    game.use({"playerId": "p", "itemDict": {"newItemName": "dec:hunter_book"}})
    assert saved["dec_hunter_target"] == [5000, 5000]
    position.return_value = (4996, 64, 5000)
    game.use({"playerId": "p", "itemDict": {"newItemName": "dec:hunter_book"}})
    assert not any("/loot give" in c.args[0] for c in game.command.SetCommand.call_args_list)
    position.return_value = (4997, 64, 5003)
    game.use({"playerId": "p", "itemDict": {"newItemName": "dec:hunter_book"}})
    assert saved["dec_hunter_target"] == [9997, 10003]
    assert sum("/loot give" in c.args[0] for c in game.command.SetCommand.call_args_list) == 1
    assert any(c.args[0] == "/xp 7000 @s" for c in game.command.SetCommand.call_args_list)

game.nuke_pending.clear()
game.nuke_jobs[:] = []
factory.CreatePos.return_value.GetFootPos.return_value = (10, 64, 10)
factory.CreateDimension.return_value.GetEntityDimensionId.return_value = 0
blocks = factory.CreateBlockInfo.return_value
blocks.SetBlockNew.reset_mock()
game.entity_loaded({"id": "bomb", "engineTypeStr": "dec:nuke"})
for _ in range(259):
    game.update()
assert blocks.SetBlockNew.call_count == 0
game.update()
assert blocks.SetBlockNew.call_count == 16
blocks.SetBlockNew.assert_any_call((11, 65, 10), {"name": "minecraft:air", "aux": 0}, 0, 0, True)
assert not game.nuke_pending and not game.nuke_jobs


# 卷轴首次潜行使用只展示，普通使用翻页，提交时核对所有槽及实际掉落路径。
assert len(skills.QUESTS) == 114
inventory = {}
def item(pos, index, full):
    return inventory.get((pos, index))
def replace(edits):
    inventory.update(edits)
    return dict((key, True) for key in edits)
def consume(index, count):
    key = (0, index)
    if count:
        inventory[key] = dict(inventory[key], count=count)
    else:
        inventory.pop(key)
    return True
stack.GetPlayerItem.side_effect = item
stack.SetPlayerAllItems.side_effect = replace
stack.SetInvItemNum.side_effect = consume
stack.GetSelectSlotId.return_value = 0
sneak = factory.CreatePlayer.return_value.isSneaking
sneak.return_value = True
scroll = {"newItemName": "dec:magic_scroll_blue", "count": 1}
inventory[0, 0] = scroll
with patch.object(random, "randint", return_value=2), patch.object(random, "randrange", side_effect=[10, 111]):
    game.use({"playerId": "p"})
assert inventory[0, 0]["extraId"] == "dec:orders:[[10, 111], 0]"
sneak.return_value = False
game.use({"playerId": "p"})
assert inventory[0, 0]["extraId"] == "dec:orders:[[10, 111], 1]"
sneak.return_value = True
inventory[0, 1] = {"newItemName": "minecraft:sweet_berries", "count": 64}
before = dict(inventory)
game.use({"playerId": "p"})
assert inventory == before
for i in range(2, 8):
    inventory[0, i] = dict(inventory[0, 1])
before = dict(inventory)
stack.SetInvItemNum.side_effect = lambda index, count: False if index == 3 else consume(index, count)
game.use({"playerId": "p"})
assert inventory == before
stack.SetInvItemNum.side_effect = consume
game.use({"playerId": "p"})
assert inventory == {(0, 7): {"newItemName": "minecraft:sweet_berries", "count": 31}}
for index, order in enumerate(skills.QUESTS):
    inventory.clear()
    inventory[0, 0] = dict(scroll, extraId="dec:orders:" + json.dumps([[index], 0]))
    for n, need in enumerate(order["needs"], 1):
        key = (2, ["head", "chest", "legs", "feet"].index(need["slot"])) if need["slot"] else (0, n)
        inventory[key] = {"newItemName": need["item"], "count": need["count"]}
    if order["level"]:
        factory.CreateLv.return_value.GetPlayerLevel.return_value = order["level"] - 1
        before = dict(inventory)
        game.use({"playerId": "p"})
        assert inventory == before
    factory.CreateLv.return_value.GetPlayerLevel.return_value = order["level"]
    game.command.SetCommand.reset_mock()
    game.use({"playerId": "p"})
    assert all(key[0] == 2 for key in inventory), order["id"]
    game.command.SetCommand.assert_any_call('/loot give @s loot "tasks/%s"' % order["id"], "p")
    game.command.SetCommand.assert_any_call("/xp %d @s" % order["xp"], "p")

# 两件饰品叠加缩短同一类武器，卸下后不会继续扣减。
assert len(cooldowns) == 73
inventory.clear()
inventory[1, 0] = {"newItemName": "dec:archer_bullet_bag"}
inventory[2, 0] = {"newItemName": "dec:archer_hat"}
game.tick = 19
game.ready_at = {"p": {"gun": 60}, "other": {"gun": 60}}
game.reduce_cooldowns("p", stack)
assert game.ready_at == {"p": {"gun": 49}, "other": {"gun": 60}}
inventory.clear()
game.reduce_cooldowns("p", stack)
assert game.ready_at["p"]["gun"] == 49
event = {"playerId": "p", "itemDict": {"newItemName": "dec:bomber"}}
game.tick = 48
game.use(event)
assert event["cancel"] and game.ready_at["p"]["gun"] == 49
game.tick = 49
event.pop("cancel")
game.use_bomber = Mock()
game.use(event)
game.use_bomber.assert_called_once()
assert game.ready_at["p"]["gun"] == 89
event["itemDict"]["newItemName"] = "dec:flintlock"
game.use(event)
assert event["cancel"]
