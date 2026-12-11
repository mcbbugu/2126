// NS 0.3 optional reference gate. Checks declared structural conditions ONLY.
// The calling reviewer must verify actual sources, text, permissions and remote state.
// Not a literary judge, full generator or enforced GitHub workflow.
export function narrativeGate(x) {
  const result=(status,reason)=>({status,reason});
  const nonempty=v=>typeof v==="string"&&v.trim().length>0;
  const refs=v=>Array.isArray(v)&&v.length>0&&v.every(nonempty);
  const evidence=e=>["checked","reused"].includes(e?.state)&&refs(e.refs);
  if(!["architecture","research","compose","review","revise","adopt"].includes(x.mode))return result("blocked","invalid_mode");
  if(x.mode==="architecture"||x.mode==="research")return result("non_manuscript","scope");
  if(x.authorRejected)return result("blocked","author_rejection");
  if(!x.architectureAccepted||!x.manuscriptAuthorized)return result("blocked","architecture_or_authorization");
  if(!["prepare","review","deliver"].includes(x.phase))return result("blocked","invalid_phase");
  if(x.mode==="adopt"&&(!x.adoptionAuthorized||x.phase!=="deliver"))return result("blocked","adoption_authorization");
  if(!x.restored||![x.baseline,x.scopeRef,x.unitId,x.contractVersion].every(nonempty))return result("repair","restore");
  if(x.isOpening&&x.openingYear!==2026)return result("repair","historical_start");
  if(!evidence(x.literary)||!evidence(x.temporal)||!evidence(x.creationPlan))return result("research_due","preflight_evidence");
  if(x.materialUnknown)return result("research_due","material_dependency");
  if(x.unauthorizedRewrite)return result("blocked","historical_authorization");
  if(x.phase==="prepare")return result("ready_to_compose","preflight_declared");
  if(!nonempty(x.draftId)||x.review?.draftId!==x.draftId||x.review?.baseline!==x.baseline||!refs(x.review?.refs))return result("repair","missing_or_stale_review");
  if(x.review.hard!=="pass"||x.review.literary!=="pass"||x.review.consistency!=="pass"||x.review.blockingIssues!==0)return result("repair","unresolved_review");
  if(x.stateDelta?.draftId!==x.draftId||x.stateDelta?.reconciled!==true)return result("repair","state_delta");
  if(x.phase==="review")return result("ready_to_checkpoint","review_declared");
  if(x.remote?.verified!==true||x.remote.draftId!==x.draftId||!nonempty(x.remote.commit))return result("checkpoint_due","remote_unverified");
  if(x.mode==="adopt"&&x.adoptionDraftId!==x.draftId)return result("blocked","adoption_target");
  return result(x.mode==="adopt"?"adopted_declared":"reviewed_candidate","structural_gate_passed");
}
