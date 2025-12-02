// import { ConvexError } from "convex/values";
import { v } from "convex/values";
import { query } from "../_generated/server";

export const getFamilyMemberById = query({
  args: {
    familyMemberId: v.id("family_members"),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();

    if (!user) {
      throw new Error("user not found");
    }

    const familyMember = await ctx.db.get(args.familyMemberId);

    if (!familyMember) {
      throw new Error("family member not found");
    }

    return familyMember;
  },
});
export const getFamilyMembersByFamilyId = query({
  args: {
    familyId: v.id("families"),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();

    if (!user) {
      throw new Error("user not found");
    }

    const userDetails = await ctx.db
      .query("users")
      .withIndex("by_token", (q) => q.eq("tokenIdentifier", user.tokenIdentifier))
      .unique();

    if (!userDetails) {
      throw new Error("user details not found");
    }

    const family = await ctx.db.get(args.familyId);

    if (!family) {
      throw new Error("Family not found");
    }
    
    if(userDetails._id !== family.created_by){
      throw new Error("User cannot access this family ehh fine girl");
    }

    const familyMembers = await ctx.db.query('family_members').withIndex('by_familyId', (q) => q.eq('family_id', family._id)).collect()

    return familyMembers;
  },
});