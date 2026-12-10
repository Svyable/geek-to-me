import { describe,expect,it } from "vitest";
import { fireEvent,render,screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ExpeditionEntry,ExpeditionStop } from "@/components/Expedition";
import { rotationExpedition,expeditionPosition,expeditionHref } from "@/data/expeditions";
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
  });
});
