"use client";

import { useState } from "react";
import {
  Files,
  Search,
  GitBranch,
  Play,
  Blocks,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";
import styles from "./VSCodeLabSection.module.css";

const LAB_FILES = [
  {
    id: "churn_prediction.py",
    name: "churn_prediction.py",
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

export default function VSCodeLabSection() {
  const [activeId, setActiveId] = useState(LAB_FILES[0].id);
  const [runCount, setRunCount] = useState(1);

  const activeFile = LAB_FILES.find((f) => f.id === activeId) || LAB_FILES[0];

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

        <div className={styles.vscodeWindow} role="region" aria-label="Interactive VS Code Data Science Workspace">
          {/* Top Title Bar */}
          <div className={styles.titleBar}>
            <div className={styles.windowDots} aria-hidden="true">
              <span className={`${styles.dot} ${styles.dotRed}`} />
              <span className={`${styles.dot} ${styles.dotYellow}`} />
              <span className={`${styles.dot} ${styles.dotGreen}`} />
            </div>

            <div className={styles.commandCenter}>
              nidads-ml-lab — Visual Studio Code
            </div>

            <div className={styles.titleActions}>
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
                <Files size={20} strokeWidth={1.7} />
              </span>
              <span className={styles.activityIcon}>
                <Search size={20} strokeWidth={1.7} />
              </span>
              <span className={styles.activityIcon}>
                <GitBranch size={20} strokeWidth={1.7} />
                <span className={styles.gitBadge}>3</span>
              </span>
              <span className={styles.activityIcon}>
                <Blocks size={20} strokeWidth={1.7} />
              </span>
            </div>

            {/* Explorer Sidebar */}
            <aside className={styles.sidebar} aria-label="Project Explorer">
              <div className={styles.sidebarHeader}>Explorer</div>
              <div className={styles.folderTitle}>
                <ChevronDown size={14} aria-hidden="true" />
                <span>NIDADS-ML-LAB</span>
              </div>

              <div className={styles.fileList}>
                {LAB_FILES.map((file) => (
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
              </div>

              <div className={styles.sidebarMeta}>
                <strong>Curriculum Lab Sync</strong>
                Click any file to inspect real Python, ML &amp; SQL workflows taught in class.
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

              <div className={styles.breadcrumbs}>{activeFile.breadcrumb}</div>

              <div className={styles.codeScroll}>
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

              {/* Integrated Terminal */}
              <div className={styles.terminalPanel}>
                <div className={styles.terminalTabs}>
                  <span>PROBLEMS (0)</span>
                  <span>OUTPUT</span>
                  <span className={styles.terminalTabActive}>TERMINAL</span>
                  <span>DEBUG CONSOLE</span>
                </div>
                <div className={styles.terminalBody} key={`${activeFile.id}-${runCount}`}>
                  <div>
                    <span className={styles.termPrompt}>(nidads-venv) PS C:\nidads-ml-lab&gt;</span>{" "}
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
              <span className={styles.statusHideMobile}>UTF-8</span>
              <span>{activeFile.language}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
