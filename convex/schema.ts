import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  messages: defineTable({
    body: v.string(),
    user: v.id("users"),
  }),
  users: defineTable({
    name: v.string(),
    tokenIdentifier: v.string(),
  }).index("by_token", ["tokenIdentifier"]),
  family_members: defineTable({
    first_name: v.string(),
    middle_name: v.string(),
    last_name: v.string(),
    date_of_birth: v.number(),
    phone_number: v.string(),
    email: v.string(),
    gender: v.union(v.literal("one"),v.literal("female"),v.literal("unknown"),v.literal("prefer not to say")),
    is_alive: v.boolean(),
    family_id: v.id("families"),
    occupation: v.string(),
    location: v.object({
      address: v.string(),
      long: v.number(),
      latt: v.number(),}        
      )
      // Location: v.optional( use this when you want to make the datatype optional
      //    v.object({
      // address: v.string(),
      // long: v.number(),
      // latt: v.number(),}  
      // )
      // ),
        
  }).index("by_familyId", ['family_id']),
  families: defineTable({
      family_name: v.string(),
      root_family_member: v.id('family_members'),
      family_member_count: v.number(),
      owner_id: v.id("users")
    }).index("by_ownerId", ['owner_id']),
  relationships: defineTable({     
     family_id: v.id("families"),
     position: v.number(),
     from_member:v.id("family_memebers"),
     to_member: v.id("family_members"),
     relationship_type: v.union(
      v.literal("parent"),
      v.literal("partner"),
     )}).index("by_familyId" , ['family_id'])
    // to derive every other relationship you just need ( parent and partner)
});