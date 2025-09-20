import { v } from "convex/values";
import { mutation } from "./_generated/server";
/**
 * Hàm kiểm tra user có tồn tại không
 */
export const createNewUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    picture: v.string(),
  },
  /**
   * hàm kiểm tra user có tồn tại không
   * @param ctx
   * @param args
   * @returns trả về đối tượng user đầu tiên được tìm thấy
   */
  async handler(ctx, args) {
    // tìm kiếm tra db xem user có tồn tại không
    const userData = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("email"), args.email))
      .collect();
    //   nếu user không tồn tại thì lưu vào db
    if (userData.length === 0) {
      const userId = await ctx.db.insert("users", {
        name: args.name,
        email: args.email,
        picture: args.picture,
      });
      const newUser = await ctx.db.get(userId);
      return { user: newUser, success: true, message: "Create new User" };
    }
    return { user: userData[0], success: true, message: "Create new User" };
  },
});
