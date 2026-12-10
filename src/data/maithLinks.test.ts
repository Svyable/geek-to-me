import { describe, expect, it } from "vitest";
import { maithPractice } from "./maithLinks";
import { atlasObject } from "./mathAtlas";
describe("mAIth companion",()=>{
  it("links curated objects to the correct topic setup",()=>{
    for(const [id,topic] of [["euler-identity","complex-analysis"],["fourier","differential-equations"],["heat","differential-equations"],["real-line-heat-kernel","differential-equations"],["standard-normal-density","probability-stats"],["brownian-marginal","probability-stats"]]){
      expect(atlasObject(id)).toBeDefined();
      const url=new URL(maithPractice(id).href);
      expect(url.origin).toBe("https://maith.lovable.app");
      expect(url.searchParams.get("topic")).toBe(topic);
      expect(url.hash).toBe("#quiz-setup");
    }
  });
  it("uses the general practice library for unmapped objects",()=>{
    expect(maithPractice("unmapped").href).toBe("https://maith.lovable.app/learn");
    expect(maithPractice()).toEqual(maithPractice("unmapped"));
  });
});
