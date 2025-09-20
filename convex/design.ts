import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
/**
 * hàm tạo mới một canvas
 * trả về id của canvas
 */
export const createNewDesign = mutation({
  args: {
    name: v.string(),
    width: v.number(),
    height: v.number(),
    uid: v.id("users"),
  },
  async handler(ctx, args) {
    const result = await ctx.db.insert("designs", {
      name: args.name,
      width: args.width,
      height: args.height,
      uid: args.uid,
    });
    return {
      canvasId: result,
      success: true,
      message: "Create new Canvas success",
    };
  },
});
export const getDesign = query({
  args: { id: v.id("designs") },
  async handler(ctx, args) {
    return await ctx.db.get(args.id);
  },
});
