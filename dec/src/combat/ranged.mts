import type { EntityRef } from "@dec-development/rimeweave/runtime";
import { world, system, vec } from "@dec-development/rimeweave/runtime";
import type { Player } from "@dec-development/rimeweave/runtime";

/** 速度为格/刻，散布用角度，延时用游戏刻。延迟射击重新读取玩家朝向。 */
export function shoot(p: Player, id: EntityRef | string, speed: number, spread: number, count = 1, delay = 0) {
  if (delay) {
    const timer = system.runInterval(() => {
      system.clearRun(timer);
      const current = world.getPlayer(p.id);
      if (current?.isAlive) shoot(current, id, speed, spread, count);
    }, delay);
    return;
  }
  for (let i = 0; i < count; i++) {
    const view = p.viewDirection;
    const jitter = () => Math.tan((Math.PI * spread) / 180) * (Math.random() - 0.5);
    const aim = vec.normalize(vec.add(view, vec.of(jitter(), jitter(), jitter())));
    const origin = vec.add(p.eyePosition, vec.scale(view, 1.5));
    // 保留射手，命中时由原生引擎处理归属、仇恨及掉落条件。
    const projectile = p.dimension.spawnEntity(id, origin, p);
    projectile.velocity = vec.scale(aim, speed);
  }
}
