import { describe,expect,it } from "vitest";
import { fireEvent,render,screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ExpeditionEntry,ExpeditionStop } from "@/components/Expedition";
import { rotationExpedition,infinityExpedition,expeditions,expeditionPosition,expeditionHref } from "@/data/expeditions";
import { atlasObject } from "@/data/mathAtlas";
describe("mathematical expedition",()=>{
  it("has six unique navigable experiment stops and a bounded sequence",()=>{
    expect(rotationExpedition.stops).toHaveLength(6);
    expect(new Set(rotationExpedition.stops.map(s=>s.id)).size).toBe(6);
    for(const [i,stop] of rotationExpedition.stops.entries()){
      expect(atlasObject(stop.id)?.experiment).toBeTruthy();
      expect(expeditionPosition(stop.id)?.index).toBe(i);
      expect(expeditionHref(stop)).toBe("/atlas/"+stop.id+"?lens=experiments");
    }
    expect(expeditionPosition("unmapped")).toBeUndefined();
    expect(expeditionPosition("euler-identity")?.previous).toBeUndefined();
    expect(expeditionPosition("brownian-marginal")?.next).toBeUndefined();
  });
  it("adds a separate three-stop arithmetic and infinity expedition without ambiguous stops",()=>{
    const ids=expeditions.flatMap(e=>e.stops.map(s=>s.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(infinityExpedition.stops).toHaveLength(3);
    for(const stop of infinityExpedition.stops){
      expect(atlasObject(stop.id)?.experiment).toBeTruthy();
      expect(expeditionPosition(stop.id)?.expedition).toBe(infinityExpedition);
    }
    expect(expeditionPosition("euclidean-algorithm")?.previous).toBeUndefined();
    expect(expeditionPosition("cantor-diagonal")?.next).toBeUndefined();
    render(<MemoryRouter><ExpeditionStop objectId="euclidean-algorithm"/></MemoryRouter>);
    expect(screen.getByRole("link",{name:/Next: Prime products/})).toHaveAttribute("href","/atlas/euler-prime-product?lens=experiments");
  });
  it("reveals a checkpoint and links to the next experiment",()=>{
    render(<MemoryRouter><ExpeditionStop objectId="euler-identity"/></MemoryRouter>);
    expect(screen.queryByText(rotationExpedition.stops[0].answer)).toBeNull();
    fireEvent.click(screen.getByRole("button",{name:"Reveal explanation"}));
    expect(screen.getByText(rotationExpedition.stops[0].answer)).toBeInTheDocument();
    expect(screen.getByRole("link",{name:/Next: Waves/})).toHaveAttribute("href","/atlas/fourier?lens=experiments");
  });
  it("opens the first stop from the entry card",()=>{
    render(<MemoryRouter><ExpeditionEntry/></MemoryRouter>);
    expect(screen.getByRole("link",{name:/Begin expedition/})).toHaveAttribute("href","/atlas/euler-identity?lens=experiments");
    expect(screen.getByRole("link",{name:/Begin integers to infinity/})).toHaveAttribute("href","/atlas/euclidean-algorithm?lens=experiments");
  });
});
