import { describe, expect, it } from "vitest";
import { maithPractice,maithConceptMappings,maithConceptsForObject,MAITH_CONCEPT_REVISION } from "./maithLinks";
import { atlasObject } from "./mathAtlas";
describe("mAIth companion",()=>{
  it("links curated objects to the correct topic setup",()=>{
    for(const [id,topic] of [["euler-identity","complex-analysis"],["fourier","differential-equations"],["heat","differential-equations"],["real-line-heat-kernel","differential-equations"],["standard-normal-density","probability-stats"],["brownian-marginal","probability-stats"],["euclidean-algorithm","number-theory"],["euler-prime-product","number-theory"],["cantor-diagonal","discrete-math"],["fundamental-calculus","calculus"],["schrodinger","quantum-mechanics"],["gravitation","classical-mechanics"],["euler-lagrange","classical-mechanics"],["gauss","electromagnetism"],["faraday","electromagnetism"],["ampere","electromagnetism"],["mass-energy","relativity"],["einstein-field","relativity"],["boltzmann","statistical-physics"],["logistic-map","nonlinear-dynamics"],["logistic-fixed-point","nonlinear-dynamics"],["logistic-lyapunov","nonlinear-dynamics"]]){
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

describe("reciprocal concept navigation",()=>{
  it("preserves all eight pinned concept bridges and exact existing object IDs",()=>{
    expect(MAITH_CONCEPT_REVISION).toMatch(/^[a-f0-9]{40}$/);
    expect(maithConceptMappings).toHaveLength(8);
    expect(new Set(maithConceptMappings.map(c=>c.conceptId+":"+c.kind+":"+c.objectId)).size).toBe(8);
    for(const c of maithConceptMappings){
      expect(atlasObject(c.objectId)).toBeDefined();
      const mapped=maithConceptsForObject(c.objectId).find(x=>x.conceptId===c.conceptId)!;
      const url=new URL(mapped.href);
      expect(url.origin).toBe("https://maith.lovable.app");
      expect(url.pathname).toBe("/learn/"+c.field+"/"+c.topic);
      expect(url.search+url.hash).toBe("");
      expect(c.scope.trim().length).toBeGreaterThan(0);
    }
    expect(maithConceptsForObject("fundamental-calculus").map(c=>c.conceptId)).toEqual(["derivatives","antiderivatives"]);
    expect(maithConceptsForObject("unmapped")).toEqual([]);
  });
});
