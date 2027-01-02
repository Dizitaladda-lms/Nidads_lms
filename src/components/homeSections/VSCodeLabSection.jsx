"use client";

import { useEffect, useState } from "react";
import {
  Files,
  Search,
  GitBranch,
  Play,
  Blocks,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  UserCircle2,
  Settings,
  X,
} from "lucide-react";
import styles from "./VSCodeLabSection.module.css";

const UNLOCK_KEY = "nidads_vscode_lab_unlocked";

const LAB_FILES = [
  {
    id: "churn_prediction.py",
    name: "churn_prediction.py",
    folder: "src",
    tag: "PY",
    tagClass: "tagPy",
    breadcrumb: "nidads-ml-lab > src > churn_prediction.py",
    language: "Python 3.11.8 ('nidads-venv')",
    cursor: "Ln 18, Col 42",
    lines: [
      [{ t: "kw", v: "import" }, { t: "var", v: " pandas " }, { t: "kw", v: "as" }, { t: "var", v: " pd" }],
      [{ t: "kw", v: "from" }, { t: "var", v: " sklearn.model_selection " }, { t: "kw", v: "import" }, { t: "var", v: " train_test_split" }],
      [{ t: "kw", v: "from" }, { t: "var", v: " sklearn.ensemble " }, { t: "kw", v: "import" }, { t: "type", v: " RandomForestClassifier" }],
      [{ t: "kw", v: "from" }, { t: "var", v: " sklearn.metrics " }, { t: "kw", v: "import" }, { t: "var", v: " accuracy_score, roc_auc_score" }],
      [],
      [{ t: "cmt", v: "# 1. Load & clean live customer dataset (48,200 rows)" }],
      [{ t: "var", v: "df" }, { t: "", v: " = pd." }, { t: "fn", v: "read_csv" }, { t: "", v: "(" }, { t: "str", v: '"data/telecom_customers.csv"' }, { t: "", v: ")." }, { t: "fn", v: "dropna" }, { t: "", v: "()" }],
      [{ t: "var", v: "X" }, { t: "", v: " = pd." }, { t: "fn", v: "get_dummies" }, { t: "", v: "(df[[" }, { t: "str", v: '"tenure"' }, { t: "", v: ", " }, { t: "str", v: '"monthly_charges"' }, { t: "", v: ", " }, { t: "str", v: '"support_calls"' }, { t: "", v: ", " }, { t: "str", v: '"contract"' }, { t: "", v: "]])" }],
      [{ t: "var", v: "y" }, { t: "", v: " = df[" }, { t: "str", v: '"churned"' }, { t: "", v: "]" }],
      [],
      [{ t: "cmt", v: "# 2. Train-test split & Random Forest pipeline" }],
      [{ t: "var", v: "X_train, X_test, y_train, y_test" }, { t: "", v: " = " }, { t: "fn", v: "train_test_split" }, { t: "", v: "(X, y, test_size=" }, { t: "num", v: "0.2" }, { t: "", v: ", random_state=" }, { t: "num", v: "42" }, { t: "", v: ")" }],
      [{ t: "var", v: "model" }, { t: "", v: " = " }, { t: "type", v: "RandomForestClassifier" }, { t: "", v: "(n_estimators=" }, { t: "num", v: "250" }, { t: "", v: ", max_depth=" }, { t: "num", v: "10" }, { t: "", v: ", random_state=" }, { t: "num", v: "42" }, { t: "", v: ")" }],
      [{ t: "var", v: "model" }, { t: "", v: "." }, { t: "fn", v: "fit" }, { t: "", v: "(X_train, y_train)" }],
      [],
      [{ t: "cmt", v: "# 3. Evaluate predictions & export retention insights" }],
      [{ t: "var", v: "preds" }, { t: "", v: " = model." }, { t: "fn", v: "predict" }, { t: "", v: "(X_test)" }],
      [{ t: "var", v: "probs" }, { t: "", v: " = model." }, { t: "fn", v: "predict_proba" }, { t: "", v: "(X_test)[:, " }, { t: "num", v: "1" }, { t: "", v: "]" }],
      [{ t: "fn", v: "print" }, { t: "", v: "(" }, { t: "str", v: 'f"Accuracy: {accuracy_score(y_test, preds):.1%} | ROC-AUC: {roc_auc_score(y_test, probs):.3f}"' }, { t: "", v: ")" }],
    ],
    terminalCommand: "python src/churn_prediction.py",
    terminalOutput: [
      { kind: "dim", text: "[INFO] Loaded 48,200 customer records (0 missing after cleaning)" },
      { kind: "accent", text: "[MODEL] RandomForestClassifier(n_estimators=250) trained in 1.42s" },
      { kind: "success", text: "✓ Accuracy: 94.8% | ROC-AUC: 0.962 | Top Driver: support_calls (0.34)" },
    ],
  },
  {
    id: "sales_eda.py",
    name: "sales_eda.py",
    folder: "src",
    tag: "PY",
    tagClass: "tagPy",
    breadcrumb: "nidads-ml-lab > src > sales_eda.py",
    language: "Python 3.11.8 ('nidads-venv')",
    cursor: "Ln 11, Col 28",
    lines: [
      [{ t: "kw", v: "import" }, { t: "var", v: " pandas " }, { t: "kw", v: "as" }, { t: "var", v: " pd" }],
      [{ t: "kw", v: "import" }, { t: "var", v: " numpy " }, { t: "kw", v: "as" }, { t: "var", v: " np" }],
      [],
      [{ t: "cmt", v: "# Aggregate Q4 revenue & cohort retention by region" }],
      [{ t: "var", v: "orders" }, { t: "", v: " = pd." }, { t: "fn", v: "read_parquet" }, { t: "", v: "(" }, { t: "str", v: '"data/orders_2026.parquet"' }, { t: "", v: ")" }],
      [{ t: "var", v: "summary" }, { t: "", v: " = (" }],
      [{ t: "", v: "    orders." }, { t: "fn", v: "groupby" }, { t: "", v: "(" }, { t: "str", v: '"region"' }, { t: "", v: ", as_index=" }, { t: "kw", v: "False" }, { t: "", v: ")" }],
      [{ t: "", v: "    ." }, { t: "fn", v: "agg" }, { t: "", v: "(revenue=(" }, { t: "str", v: '"amount"' }, { t: "", v: ", " }, { t: "str", v: '"sum"' }, { t: "", v: "), aov=(" }, { t: "str", v: '"amount"' }, { t: "", v: ", " }, { t: "str", v: '"mean"' }, { t: "", v: "))" }],
      [{ t: "", v: "    ." }, { t: "fn", v: "sort_values" }, { t: "", v: "(" }, { t: "str", v: '"revenue"' }, { t: "", v: ", ascending=" }, { t: "kw", v: "False" }, { t: "", v: ")" }],
      [{ t: "", v: ")" }],
      [{ t: "fn", v: "print" }, { t: "", v: "(summary." }, { t: "fn", v: "head" }, { t: "", v: "(" }, { t: "num", v: "4" }, { t: "", v: "))" }],
    ],
    terminalCommand: "python src/sales_eda.py",
    terminalOutput: [
      { kind: "dim", text: "   region       revenue      aov" },
      { kind: "accent", text: "0  Delhi NCR   ₹4,82,40,000  ₹3,420" },
      { kind: "success", text: "✓ Exported Power BI summary dataset -> dist/regional_kpis.csv" },
    ],
  },
  {
    id: "customer_segments.sql",
    name: "customer_segments.sql",
    folder: "sql",
    tag: "SQL",
    tagClass: "tagSql",
    breadcrumb: "nidads-ml-lab > sql > customer_segments.sql",
    language: "PostgreSQL",
    cursor: "Ln 10, Col 19",
    lines: [
      [{ t: "cmt", v: "-- RFM Cohort Segmentation using CTE & Window Functions" }],
      [{ t: "kw", v: "WITH" }, { t: "var", v: " rfm_base " }, { t: "kw", v: "AS" }, { t: "", v: " (" }],
      [{ t: "", v: "  " }, { t: "kw", v: "SELECT" }, { t: "var", v: " customer_id" }, { t: "", v: "," }],
      [{ t: "", v: "    " }, { t: "fn", v: "COUNT" }, { t: "", v: "(order_id) " }, { t: "kw", v: "AS" }, { t: "var", v: " frequency" }, { t: "", v: "," }],
      [{ t: "", v: "    " }, { t: "fn", v: "SUM" }, { t: "", v: "(net_amount) " }, { t: "kw", v: "AS" }, { t: "var", v: " monetary" }],
      [{ t: "", v: "  " }, { t: "kw", v: "FROM" }, { t: "type", v: " analytics.orders" }],
      [{ t: "", v: "  " }, { t: "kw", v: "GROUP BY" }, { t: "var", v: " customer_id" }],
      [{ t: "", v: ")" }],
      [{ t: "kw", v: "SELECT" }, { t: "", v: " *, " }, { t: "fn", v: "NTILE" }, { t: "", v: "(" }, { t: "num", v: "4" }, { t: "", v: ") " }, { t: "kw", v: "OVER" }, { t: "", v: " (" }, { t: "kw", v: "ORDER BY" }, { t: "var", v: " monetary " }, { t: "kw", v: "DESC" }, { t: "", v: ") " }, { t: "kw", v: "AS" }, { t: "var", v: " tier" }],
      [{ t: "kw", v: "FROM" }, { t: "var", v: " rfm_base" }, { t: "", v: ";" }],
    ],
    terminalCommand: "psql -f sql/customer_segments.sql",
    terminalOutput: [
      { kind: "dim", text: "Query executed in 38 ms | 12,450 customer cohorts ranked" },
      { kind: "accent", text: "Tier 1 (Top 25%): 3,112 VIP accounts | 61.4% of total revenue" },
      { kind: "success", text: "✓ Cohort table refreshed for automated campaign targeting" },
    ],
  },
  {
    id: "requirements.txt",
    name: "requirements.txt",
    folder: "root",
    tag: "TXT",
    tagClass: "tagTxt",
    breadcrumb: "nidads-ml-lab > requirements.txt",
    language: "Pip Requirements",
    cursor: "Ln 6, Col 1",
    lines: [
      [{ t: "cmt", v: "# Core Data Science & ML Stack taught at NIDADS" }],
      [{ t: "var", v: "pandas" }, { t: "", v: "==" }, { t: "num", v: "2.2.3" }],
      [{ t: "var", v: "numpy" }, { t: "", v: "==" }, { t: "num", v: "2.1.3" }],
      [{ t: "var", v: "scikit-learn" }, { t: "", v: "==" }, { t: "num", v: "1.5.2" }],
      [{ t: "var", v: "matplotlib" }, { t: "", v: "==" }, { t: "num", v: "3.9.2" }],
      [{ t: "var", v: "xgboost" }, { t: "", v: "==" }, { t: "num", v: "2.1.2" }],
    ],
    terminalCommand: "pip list --format=columns",
    terminalOutput: [
      { kind: "dim", text: "Environment: nidads-venv (Python 3.11.8)" },
      { kind: "success", text: "✓ All 6 production Data Science & ML packages verified" },
    ],
  },
];

const linesToPlainText = (lines) =>
  lines.map((tokens) => tokens.map((tok) => tok.v).join("")).join("\n");

const INITIAL_CODE_MAP = Object.fromEntries(
  LAB_FILES.map((file) => [file.id, linesToPlainText(file.lines)])
);

const MINIMAP_BARS = [
  { w: "80%", accent: false },
  { w: "92%", accent: true },
  { w: "86%", accent: false },
  { w: "72%", accent: false },
  { w: "45%", accent: false },
  { w: "90%", accent: true },
  { w: "78%", accent: false },
  { w: "95%", accent: false },
  { w: "62%", accent: false },
  { w: "84%", accent: true },
  { w: "70%", accent: false },
  { w: "88%", accent: false },
  { w: "94%", accent: true },
  { w: "66%", accent: false },
  { w: "76%", accent: false },
];

export default function VSCodeLabSection() {
  const [activeId, setActiveId] = useState(LAB_FILES[0].id);
  const [codeMap, setCodeMap] = useState(INITIAL_CODE_MAP);
  const [runCount, setRunCount] = useState(1);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [thankYouMsg, setThankYouMsg] = useState("");
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [leadError, setLeadError] = useState("");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(UNLOCK_KEY) === "1") {
        setIsUnlocked(true);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const activeFile = LAB_FILES.find((f) => f.id === activeId) || LAB_FILES[0];
  const srcFiles = LAB_FILES.filter((f) => f.folder === "src");
  const sqlFiles = LAB_FILES.filter((f) => f.folder === "sql");
  const rootFiles = LAB_FILES.filter((f) => f.folder === "root");

  const handleRequestEdit = () => {
    if (!isUnlocked) {
      setShowLeadModal(true);
    }
  };

  const handleLeadSubmit = async (event) => {
    event.preventDefault();
    const cleanName = leadName.trim();
    const digitsOnly = leadPhone.replace(/\D/g, "");

    if (!cleanName) {
      setLeadError("Please enter your name.");
      return;
    }
    if (digitsOnly.length < 10) {
      setLeadError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    setLeadError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          mobile: digitsOnly,
          phone: digitsOnly,
          course: "Diploma in Data Science & AI",
          source: "VS Code Lab Editor",
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.success === false) {
        setLeadError(data?.error || "Unable to submit details. Please try again.");
        return;
      }

      setIsUnlocked(true);
      setThankYouMsg(
        `Thank you, ${cleanName}! Live Python & SQL code editor is now unlocked for you.`
      );
      setShowLeadModal(false);
      setLeadName("");
      setLeadPhone("");
      try {
        sessionStorage.setItem(UNLOCK_KEY, "1");
      } catch {
        // ignore
      }
    } catch {
      setLeadError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className={styles.section}
      id="python-vscode-lab"
      aria-labelledby="vscode-lab-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Hands-On Python &amp; Data Science Lab</span>
          <h2 id="vscode-lab-heading" className={styles.title}>
            Write Real <span className={styles.highlight}>Python &amp; Data Science Code</span> Like an Industry Pro
          </h2>
          <p className={styles.description}>
            Practice Pandas, Scikit-Learn, SQL analytics, and real-world ML pipelines inside an authentic VS Code workflow — analyze live datasets, inspect terminal outputs, and build job-ready projects from day one.
          </p>
        </header>

        {thankYouMsg && (
          <div
            role="status"
            style={{
              maxWidth: "720px",
              margin: "0 auto 18px",
              padding: "12px 16px",
              borderRadius: "10px",
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              color: "#166534",
              fontSize: "14px",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <span>✓ {thankYouMsg}</span>
            <button
              type="button"
              onClick={() => setThankYouMsg("")}
              aria-label="Dismiss message"
              style={{
                background: "transparent",
                border: "none",
                color: "#166534",
                cursor: "pointer",
                fontSize: "16px",
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        <div className={styles.vscodeWindow} role="region" aria-label="Interactive VS Code Data Science Workspace">
          {/* Top Title & Menu Bar (Image 2 Style) */}
          <div className={styles.titleBar}>
            <div className={styles.titleLeft}>
              <div className={styles.windowDots} aria-hidden="true">
                <span className={`${styles.dot} ${styles.dotRed}`} />
                <span className={`${styles.dot} ${styles.dotYellow}`} />
                <span className={`${styles.dot} ${styles.dotGreen}`} />
              </div>
              <div className={styles.menuBar} aria-hidden="true">
                <span>File</span>
                <span>Edit</span>
                <span>Selection</span>
                <span>View</span>
                <span>Go</span>
                <span>Run</span>
                <span>Terminal</span>
                <span>Help</span>
              </div>
            </div>

            <div className={styles.commandCenter}>nidads-ml-lab</div>

            <div className={styles.titleActions}>
              <span className={styles.editHintBadge}>
                {isUnlocked ? "Live Edit Enabled" : "Click code to edit"}
              </span>
              <button
                type="button"
                className={styles.runBtn}
                onClick={() => setRunCount((c) => c + 1)}
              >
                <Play size={12} fill="currentColor" aria-hidden="true" />
                Run Code
              </button>
            </div>
          </div>

          {/* Workbench Body */}
          <div className={styles.workbench}>
            {/* Activity Bar */}
            <div className={styles.activityBar} aria-hidden="true">
              <span className={`${styles.activityIcon} ${styles.activityIconActive}`}>
                <Files size={19} strokeWidth={1.7} />
              </span>
              <span className={styles.activityIcon}>
                <Search size={19} strokeWidth={1.7} />
              </span>
              <span className={styles.activityIcon}>
                <GitBranch size={19} strokeWidth={1.7} />
                <span className={styles.gitBadge}>3</span>
              </span>
              <span className={styles.activityIcon}>
                <Blocks size={19} strokeWidth={1.7} />
              </span>
              <div className={styles.activityBottom}>
                <span className={styles.activityIcon}>
                  <UserCircle2 size={19} strokeWidth={1.7} />
                </span>
                <span className={styles.activityIcon}>
                  <Settings size={18} strokeWidth={1.7} />
                </span>
              </div>
            </div>

            {/* Explorer Sidebar */}
            <aside className={styles.sidebar} aria-label="Project Explorer">
              <div className={styles.sidebarHeader}>
                <span>Explorer</span>
                <span>•••</span>
              </div>

              <div className={styles.folderTitle}>
                <ChevronDown size={14} aria-hidden="true" />
                <span>NIDADS-ML-LAB</span>
              </div>

              <div className={styles.fileList}>
                <div className={styles.treeGroup}>
                  <ChevronDown size={13} aria-hidden="true" />
                  <span>src</span>
                </div>
                {srcFiles.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    className={`${styles.fileBtn} ${file.id === activeFile.id ? styles.fileBtnActive : ""}`}
                    onClick={() => setActiveId(file.id)}
                  >
                    <span className={`${styles.fileTag} ${styles[file.tagClass]}`}>{file.tag}</span>
                    <span>{file.name}</span>
                  </button>
                ))}

                <div className={styles.treeGroup}>
                  <ChevronDown size={13} aria-hidden="true" />
                  <span>sql</span>
                </div>
                {sqlFiles.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    className={`${styles.fileBtn} ${file.id === activeFile.id ? styles.fileBtnActive : ""}`}
                    onClick={() => setActiveId(file.id)}
                  >
                    <span className={`${styles.fileTag} ${styles[file.tagClass]}`}>{file.tag}</span>
                    <span>{file.name}</span>
                  </button>
                ))}

                <div className={styles.treeGroup}>
                  <ChevronRight size={13} aria-hidden="true" />
                  <span>data</span>
                </div>

                {rootFiles.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    className={`${styles.fileBtn} ${styles.fileBtnRoot} ${
                      file.id === activeFile.id ? styles.fileBtnActive : ""
                    }`}
                    onClick={() => setActiveId(file.id)}
                  >
                    <span className={`${styles.fileTag} ${styles[file.tagClass]}`}>{file.tag}</span>
                    <span>{file.name}</span>
                  </button>
                ))}
              </div>

              <div className={styles.sidebarSectionsBottom} aria-hidden="true">
                <div className={styles.sidebarAccordionRow}>
                  <ChevronRight size={12} />
                  <span>Outline</span>
                </div>
                <div className={styles.sidebarAccordionRow}>
                  <ChevronRight size={12} />
                  <span>Timeline</span>
                </div>
              </div>
            </aside>

            {/* Editor + Terminal */}
            <div className={styles.editorColumn}>
              <div className={styles.tabsBar} role="tablist" aria-label="Open files">
                {LAB_FILES.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    role="tab"
                    aria-selected={file.id === activeFile.id}
                    className={`${styles.tabBtn} ${file.id === activeFile.id ? styles.tabBtnActive : ""}`}
                    onClick={() => setActiveId(file.id)}
                  >
                    <span className={`${styles.fileTag} ${styles[file.tagClass]}`}>{file.tag}</span>
                    <span>{file.name}</span>
                  </button>
                ))}
              </div>

              <div className={styles.breadcrumbs}>
                <span>{activeFile.breadcrumb}</span>
                {!isUnlocked ? (
                  <span style={{ color: "#c084fc", fontSize: "0.68rem" }}>
                    Click code to edit &amp; test live
                  </span>
                ) : null}
              </div>

              <div className={styles.editorSplit}>
                {isUnlocked ? (
                  <textarea
                    className={styles.editableTextarea}
                    value={codeMap[activeFile.id] ?? ""}
                    onChange={(e) =>
                      setCodeMap((prev) => ({
                        ...prev,
                        [activeFile.id]: e.target.value,
                      }))
                    }
                    spellCheck={false}
                    aria-label={`Edit ${activeFile.name}`}
                  />
                ) : (
                  <div
                    className={styles.codeScroll}
                    onClick={handleRequestEdit}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleRequestEdit();
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Click to edit ${activeFile.name}`}
                  >
                    {activeFile.lines.map((tokens, idx) => (
                      <div
                        key={`${activeFile.id}-${idx}`}
                        className={`${styles.codeLine} ${idx === 12 ? styles.codeLineActive : ""}`}
                      >
                        <span className={styles.lineNum}>{idx + 1}</span>
                        <span className={styles.lineCode}>
                          {tokens.length === 0 ? (
                            " "
                          ) : (
                            tokens.map((tok, tIdx) => (
                              <span key={tIdx} className={tok.t ? styles[tok.t] : undefined}>
                                {tok.v}
                              </span>
                            ))
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className={styles.minimap} aria-hidden="true">
                  {MINIMAP_BARS.map((bar, idx) => (
                    <span
                      key={idx}
                      className={`${styles.minimapBar} ${bar.accent ? styles.minimapBarAccent : ""}`}
                      style={{ width: bar.w }}
                    />
                  ))}
                </div>
              </div>

              {/* Integrated Terminal */}
              <div className={styles.terminalPanel}>
                <div className={styles.terminalTabs}>
                  <span>Problems</span>
                  <span>Output</span>
                  <span>Ports</span>
                  <span>Debug Console</span>
                  <span className={styles.terminalTabActive}>Terminal</span>
                </div>
                <div className={styles.terminalBody} key={`${activeFile.id}-${runCount}`}>
                  <div>
                    <span className={styles.termPrompt}>C:\Users\nidads\Desktop\nidads-ml-lab&gt;</span>{" "}
                    {activeFile.terminalCommand}
                  </div>
                  {activeFile.terminalOutput.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.kind === "success"
                          ? styles.termSuccess
                          : line.kind === "accent"
                          ? styles.termAccent
                          : styles.termDim
                      }
                    >
                      {line.text}
                    </div>
                  ))}
                  {runCount > 1 ? (
                    <div className={styles.termSuccess}>
                      ✓ Executed run #{runCount} cleanly (0 errors)
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Status Bar */}
          <div className={styles.statusBar}>
            <div className={styles.statusGroup}>
              <span>main*</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <CheckCircle2 size={12} aria-hidden="true" /> 0 Errors
              </span>
            </div>
            <div className={styles.statusGroup}>
              <span className={styles.statusHideMobile}>{activeFile.cursor}</span>
              <span className={styles.statusHideMobile}>Spaces: 4</span>
              <span className={styles.statusHideMobile}>UTF-8</span>
              <span>{activeFile.language}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Name + Phone Lead Form Modal triggered when visitor tries to edit code */}
      {showLeadModal ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="vscode-lead-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLeadModal(false);
          }}
        >
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <div>
                <h3 id="vscode-lead-modal-title" className={styles.modalTitle}>
                  Unlock Live Code Editor
                </h3>
                <p className={styles.modalSub}>
                  Enter your name and mobile number to edit and test this Python &amp; SQL code live.
                </p>
              </div>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setShowLeadModal(false)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <form className={styles.modalForm} onSubmit={handleLeadSubmit}>
              <label className={styles.modalLabel}>
                Full Name
                <input
                  type="text"
                  className={styles.modalInput}
                  placeholder="Enter your name"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  required
                  autoFocus
                />
              </label>

              <label className={styles.modalLabel}>
                Mobile Number
                <input
                  type="tel"
                  className={styles.modalInput}
                  placeholder="Enter 10-digit mobile number"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  required
                />
              </label>

              {leadError ? <p className={styles.modalError}>{leadError}</p> : null}

              <button type="submit" className={styles.modalSubmit} disabled={submitting}>
                {submitting ? "Unlocking..." : "Unlock & Edit Code →"}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </section>
  );
}
