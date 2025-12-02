// this file is where we modify the db, we can either update , enter new values and delete existing records 

import { mutation } from "../_generated/server";
import {v} from "convex/values";



const deleteFamilyMember = mutation({ 
    args: {
        familyMemberId: v.id('family_members')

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

    const familyMember = await ctx.db.get(args.familyMemberId);

    if (!familyMember) {
      throw new Error("Family Member not found");
    }
    

    const family = await ctx.db.get(familyMember.family_id);
    if (!family) {
      throw new Error("Family  not found");
    }

    if(userDetails._id !== family.created_by){
      throw new Error("User does not have permission to delete this family");
    }
    await ctx.db.delete(args.familyMemberId)

    }
}
)
