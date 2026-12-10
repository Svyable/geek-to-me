// Sister-product destinations. Only curated topic mappings are advertised as relevant.
export const MAITH_HOME = "https://maith.lovable.app/";
const topics: Record<string,{slug:string;label:string}> = {
  "euler-identity": {slug:"complex-analysis",label:"Complex analysis"},
  fourier: {slug:"differential-equations",label:"Differential equations"},
  heat: {slug:"differential-equations",label:"Differential equations"},
};
export function maithPractice(id?:string) {
  const topic=id?topics[id]:undefined;
  return topic ? {label:topic.label,href:MAITH_HOME+"?topic="+encodeURIComponent(topic.slug)+"#quiz-setup"} : {label:"Browse practice topics",href:MAITH_HOME+"learn"};
}
