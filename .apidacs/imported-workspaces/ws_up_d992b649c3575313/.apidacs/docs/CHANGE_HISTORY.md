# Integrity Lifecycle & State-Transition History

Recent events: 133

| Timestamp | Finding | Action | Transition | Actor | Reason |
|---|---|---|---|---|---|
| 2026-12-09T22:59:43.403Z | `fnd_9089472de29243e7` | `START_VERIFICATION` | `VERIFICATION_PENDING` -> `VERIFYING` | web-verifier | Running static analysis and regression verification |
| 2026-12-09T22:59:43.400Z | `fnd_9089472de29243e7` | `MARK_VERIFICATION_PENDING` | `REMEDIATION_IN_PROGRESS` -> `VERIFICATION_PENDING` | web-verifier | Awaiting multi-category verification |
| 2026-12-09T22:59:43.392Z | `fnd_9089472de29243e7` | `BEGIN_REMEDIATION` | `APPROVED` -> `REMEDIATION_IN_PROGRESS` | web-verifier | Recorded remediation execution phase |
| 2026-12-09T22:57:45.153Z | `fnd_9089472de29243e7` | `APPROVE_REMEDIATION` | `REMEDIATION_PLANNED` -> `APPROVED` | lead-engineer | Approved remediation plan plan_eff1c7ed1b1f23cb |
| 2026-12-09T22:57:34.322Z | `fnd_9089472de29243e7` | `CREATE_REMEDIATION_PLAN` | `INVESTIGATED` -> `REMEDIATION_PLANNED` | web-planner | Created remediation plan plan_eff1c7ed1b1f23cb (rev 1) |
| 2026-12-09T22:42:54.841Z | `fnd_2259d90440acaf3c` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.837Z | `fnd_2259d90440acaf3c` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.836Z | `fnd_f6de3fc72237b55d` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.832Z | `fnd_f6de3fc72237b55d` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.830Z | `fnd_acac6bb24ca09b74` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.827Z | `fnd_acac6bb24ca09b74` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.825Z | `fnd_a125e1aad248e407` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.822Z | `fnd_a125e1aad248e407` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.820Z | `fnd_4ad923aa3abee517` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | Function is exported and may satisfy an external or cross-module contract. |
| 2026-12-09T22:42:54.817Z | `fnd_4ad923aa3abee517` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.815Z | `fnd_b0d3232932366277` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.811Z | `fnd_b0d3232932366277` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.810Z | `fnd_d964a14ab2db419b` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.806Z | `fnd_d964a14ab2db419b` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.805Z | `fnd_a6ea60a61c6467af` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.801Z | `fnd_a6ea60a61c6467af` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.799Z | `fnd_92da4dbf691413df` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.794Z | `fnd_92da4dbf691413df` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.786Z | `fnd_b872f8ba60501f21` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.782Z | `fnd_b872f8ba60501f21` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.780Z | `fnd_d0e11499f9b0b5c0` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.775Z | `fnd_d0e11499f9b0b5c0` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.774Z | `fnd_3d7ddb2e5785a484` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.769Z | `fnd_3d7ddb2e5785a484` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.767Z | `fnd_fa65d16b83840d6b` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.763Z | `fnd_fa65d16b83840d6b` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.762Z | `fnd_317353d34bd2ddd1` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.758Z | `fnd_317353d34bd2ddd1` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.756Z | `fnd_449ccc82103f0817` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.752Z | `fnd_449ccc82103f0817` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.750Z | `fnd_b59a14b78a9f3f05` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.746Z | `fnd_b59a14b78a9f3f05` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.744Z | `fnd_d6fdecccfef66065` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.740Z | `fnd_d6fdecccfef66065` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.739Z | `fnd_603311022d2ddd56` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.735Z | `fnd_603311022d2ddd56` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.733Z | `fnd_e46efa07a84bfc61` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.729Z | `fnd_e46efa07a84bfc61` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.727Z | `fnd_c094117449e049cb` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.723Z | `fnd_c094117449e049cb` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.721Z | `fnd_12f5dbaedc738091` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.717Z | `fnd_12f5dbaedc738091` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.715Z | `fnd_cc58eac03c7d30c9` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.711Z | `fnd_cc58eac03c7d30c9` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.709Z | `fnd_862a82ac083ac027` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.705Z | `fnd_862a82ac083ac027` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.703Z | `fnd_a0ded5c4f1ef65e6` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.698Z | `fnd_a0ded5c4f1ef65e6` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.696Z | `fnd_e3d910a1292c5fd3` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.689Z | `fnd_e3d910a1292c5fd3` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.687Z | `fnd_572c30c0397ab049` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.683Z | `fnd_572c30c0397ab049` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.682Z | `fnd_32b379281e9e23a2` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.678Z | `fnd_32b379281e9e23a2` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.676Z | `fnd_6ebc995f4e195531` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.671Z | `fnd_6ebc995f4e195531` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.670Z | `fnd_93e809ffb04bd826` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No static callers found; verify indirect callbacks or runtime dispatch before modifying. |
| 2026-12-09T22:42:54.666Z | `fnd_93e809ffb04bd826` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.664Z | `fnd_8ac2fac7435912ac` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | No direct or indirect references detected in module scope; confirm intended purpose before removal. |
| 2026-12-09T22:42:54.660Z | `fnd_8ac2fac7435912ac` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.656Z | `fnd_f500f3118dac72b2` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | Diagnostic suppression or weakened/empty test undermines verification integrity. |
| 2026-12-09T22:42:54.652Z | `fnd_f500f3118dac72b2` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.646Z | `fnd_9089472de29243e7` | `COMPLETE_INVESTIGATION` | `INVESTIGATING` -> `INVESTIGATED` | apidacs-orchestrator | Diagnostic suppression or weakened/empty test undermines verification integrity. |
| 2026-12-09T22:42:54.641Z | `fnd_9089472de29243e7` | `START_INVESTIGATION` | `PENDING` -> `INVESTIGATING` | apidacs-orchestrator | Initiated 8-step read-only AST & dependency investigation |
| 2026-12-09T22:42:54.638Z | `fnd_2259d90440acaf3c` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.638Z | `fnd_f6de3fc72237b55d` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.638Z | `fnd_2259d90440acaf3c` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.637Z | `fnd_b0d3232932366277` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.637Z | `fnd_acac6bb24ca09b74` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.637Z | `fnd_4ad923aa3abee517` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.637Z | `fnd_a125e1aad248e407` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.637Z | `fnd_a125e1aad248e407` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.637Z | `fnd_b0d3232932366277` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.637Z | `fnd_f6de3fc72237b55d` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.637Z | `fnd_acac6bb24ca09b74` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.637Z | `fnd_4ad923aa3abee517` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.636Z | `fnd_a6ea60a61c6467af` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.636Z | `fnd_b872f8ba60501f21` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.636Z | `fnd_92da4dbf691413df` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.636Z | `fnd_d964a14ab2db419b` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.636Z | `fnd_a6ea60a61c6467af` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.636Z | `fnd_d964a14ab2db419b` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.636Z | `fnd_b872f8ba60501f21` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.636Z | `fnd_d0e11499f9b0b5c0` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.636Z | `fnd_d0e11499f9b0b5c0` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.636Z | `fnd_92da4dbf691413df` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.635Z | `fnd_449ccc82103f0817` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.635Z | `fnd_3d7ddb2e5785a484` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.635Z | `fnd_317353d34bd2ddd1` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.635Z | `fnd_b59a14b78a9f3f05` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.635Z | `fnd_fa65d16b83840d6b` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.635Z | `fnd_317353d34bd2ddd1` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.635Z | `fnd_b59a14b78a9f3f05` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.635Z | `fnd_449ccc82103f0817` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.635Z | `fnd_3d7ddb2e5785a484` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.635Z | `fnd_fa65d16b83840d6b` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.634Z | `fnd_c094117449e049cb` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.634Z | `fnd_d6fdecccfef66065` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.634Z | `fnd_603311022d2ddd56` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.634Z | `fnd_d6fdecccfef66065` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.634Z | `fnd_603311022d2ddd56` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.634Z | `fnd_12f5dbaedc738091` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.634Z | `fnd_12f5dbaedc738091` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.634Z | `fnd_c094117449e049cb` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.634Z | `fnd_e46efa07a84bfc61` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.634Z | `fnd_e46efa07a84bfc61` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.633Z | `fnd_e3d910a1292c5fd3` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.633Z | `fnd_572c30c0397ab049` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.633Z | `fnd_862a82ac083ac027` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.633Z | `fnd_a0ded5c4f1ef65e6` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.633Z | `fnd_cc58eac03c7d30c9` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.633Z | `fnd_572c30c0397ab049` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.633Z | `fnd_a0ded5c4f1ef65e6` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.633Z | `fnd_862a82ac083ac027` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.633Z | `fnd_e3d910a1292c5fd3` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.633Z | `fnd_cc58eac03c7d30c9` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.632Z | `fnd_32b379281e9e23a2` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.632Z | `fnd_93e809ffb04bd826` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.632Z | `fnd_8ac2fac7435912ac` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.632Z | `fnd_32b379281e9e23a2` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.632Z | `fnd_6ebc995f4e195531` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (UNREACHABLE_OR_INDIRECT_FUNCTION) |
| 2026-12-09T22:42:54.632Z | `fnd_93e809ffb04bd826` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.632Z | `fnd_6ebc995f4e195531` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.632Z | `fnd_8ac2fac7435912ac` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-dataflow (UNUSED_VARIABLE_DECLARATION) |
| 2026-12-09T22:42:54.631Z | `fnd_f500f3118dac72b2` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.631Z | `fnd_9089472de29243e7` | `QUEUE_TRIAGE` | `REGISTERED` -> `PENDING` | apidacs-orchestrator | Automatically queued for lifecycle investigation |
| 2026-12-09T22:42:54.631Z | `fnd_9089472de29243e7` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (DIAGNOSTIC_SUPPRESSION) |
| 2026-12-09T22:42:54.631Z | `fnd_f500f3118dac72b2` | `REGISTER_FINDING` | `NEW` -> `REGISTERED` | apidacs-orchestrator | Registered from apidacs-ast (DIAGNOSTIC_SUPPRESSION) |
