import { narrativeGate } from "./gate.mjs";

function gateCases(archivedYear) {
  const good={mode:"compose",phase:"prepare",architectureAccepted:true,manuscriptAuthorized:true,restored:true,baseline:"fixture-base",scopeRef:"fixture-context",unitId:"fixture-unit",contractVersion:"0.3",isOpening:true,openingYear:2026,literary:{state:"checked",refs:["fixture-literary"]},temporal:{state:"reused",refs:["fixture-temporal"]},creationPlan:{state:"checked",refs:["fixture-plan"]}};
  const ready={...good,phase:"deliver",draftId:"fixture-draft-2",review:{draftId:"fixture-draft-2",baseline:"fixture-base",refs:["fixture-review"],hard:"pass",literary:"pass",consistency:"pass",blockingIssues:0},stateDelta:{draftId:"fixture-draft-2",reconciled:true},remote:{verified:true,draftId:"fixture-draft-2",commit:"fixture-remote"}};
  const cases=[
    ["architecture-only",{...good,mode:"architecture"},"non_manuscript","scope"],
    ["research-only",{...good,mode:"research"},"non_manuscript","scope"],
    ["unknown-mode",{...good,mode:"other"},"blocked","invalid_mode"],
    ["rejected-second-opening",{...good,authorRejected:true},"blocked","author_rejection"],
    ["architecture-unaccepted",{...good,architectureAccepted:false},"blocked","architecture_or_authorization"],
    ["manuscript-not-authorized",{...good,manuscriptAuthorized:false},"blocked","architecture_or_authorization"],
    ["missing-resume",{...good,restored:false},"repair","restore"],
    ["archived-first-opening",{...good,openingYear:archivedYear},"repair","historical_start"],
    ["literary-KA-empty",{...good,literary:{state:"checked",refs:[]}},"research_due","preflight_evidence"],
    ["temporal-KA-pending",{...good,temporal:{state:"pending",refs:["fixture-temporal"]}},"research_due","preflight_evidence"],
    ["missing-conception",{...good,creationPlan:null},"research_due","preflight_evidence"],
    ["material-dependency",{...good,materialUnknown:true},"research_due","material_dependency"],
    ["rewrite-without-permission",{...good,unauthorizedRewrite:true},"blocked","historical_authorization"],
    ["preflight-complete",good,"ready_to_compose","preflight_declared"],
    ["raw-draft",{...good,phase:"review",draftId:"fixture-draft-1"},"repair","missing_or_stale_review"],
    ["changed-after-review",{...ready,draftId:"fixture-draft-3"},"repair","missing_or_stale_review"],
    ["stale-review-base",{...ready,baseline:"other-base"},"repair","missing_or_stale_review"],
    ["literary-failure",{...ready,review:{...ready.review,literary:"repair"}},"repair","unresolved_review"],
    ["consistency-failure",{...ready,review:{...ready.review,consistency:"repair"}},"repair","unresolved_review"],
    ["blocking-issue",{...ready,review:{...ready.review,blockingIssues:1}},"repair","unresolved_review"],
    ["missing-state-delta",{...ready,stateDelta:null},"repair","state_delta"],
    ["reviewed-not-committed",{...ready,phase:"review",remote:null},"ready_to_checkpoint","review_declared"],
    ["unverified-remote",{...ready,remote:{...ready.remote,verified:false}},"checkpoint_due","remote_unverified"],
    ["wrong-remote-version",{...ready,remote:{...ready.remote,draftId:"fixture-older"}},"checkpoint_due","remote_unverified"],
    ["structural-candidate",ready,"reviewed_candidate","structural_gate_passed"],
    ["adoption-without-author",{...ready,mode:"adopt"},"blocked","adoption_authorization"],
    ["wrong-adoption-target",{...ready,mode:"adopt",adoptionAuthorized:true,adoptionDraftId:"fixture-older"},"blocked","adoption_target"],
    ["authorized-adoption",{...ready,mode:"adopt",adoptionAuthorized:true,adoptionDraftId:ready.draftId},"adopted_declared","structural_gate_passed"]
  ];
  return cases.map(([name,input,status,reason])=>{const actual=narrativeGate(input);return {name,expected:{status,reason},actual,pass:actual.status===status&&actual.reason===reason}});
}

// Actual archive opening year read from blob 0dc23ed1fda772b6e7f1dad9a6ff065ae6226365; remaining inputs are fixtures.
const results=gateCases(2126);
for (const r of results) if (!r.pass) throw new Error(JSON.stringify(r));
console.log(results.length+" structural cases passed");
