// 插件入口示例
export function activate(ctx) {
  ctx.log("plugin activated");
}

export function deactivate(ctx) {
  ctx.log("plugin deactivated");
}

export const meta = {
  name: "dsh-plugin-demo",
  version: "0.1.0",
  description: "最小插件骨架"
};
