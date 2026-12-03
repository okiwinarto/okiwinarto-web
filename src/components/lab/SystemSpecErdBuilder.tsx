"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Database,
  Download,
  GitBranch,
  Plus,
  RotateCcw,
  Send,
  Trash2,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

type SqlType = "BIGINT" | "VARCHAR" | "TEXT" | "DECIMAL" | "BOOLEAN" | "TIMESTAMP" | "ENUM";
type Cardinality = "1:N" | "1:1" | "N:M";
type ExportTab = "mermaid" | "sql" | "srs";

interface ColumnDef {
  id: string;
  name: string;
  type: SqlType;
  isPk: boolean;
  isFk: boolean;
  notNull: boolean;
}

interface EntityDef {
  id: string;
  name: string;
  columns: ColumnDef[];
}

interface RelationDef {
  id: string;
  fromEntityId: string;
  toEntityId: string;
  cardinality: Cardinality;
  label: string;
}

interface BlueprintPreset {
  id: string;
  name: { id: string; en: string };
  projectTitle: { id: string; en: string };
  entities: EntityDef[];
  relations: RelationDef[];
}

const SQL_TYPES: SqlType[] = ["BIGINT", "VARCHAR", "TEXT", "DECIMAL", "BOOLEAN", "TIMESTAMP", "ENUM"];

const PRESETS: BlueprintPreset[] = [
  {
    id: "public-service",
    name: { id: "Layanan & Tiket Instansi", en: "Public Service & Ticketing" },
    projectTitle: {
      id: "Sistem Layanan & Pelacakan Tiket Terpadu",
      en: "Integrated Service Portal & Ticket Tracking",
    },
    entities: [
      {
        id: "users",
        name: "users",
        columns: [
          { id: "u1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "u2", name: "full_name", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
          { id: "u3", name: "email", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
          { id: "u4", name: "role", type: "ENUM", isPk: false, isFk: false, notNull: true },
        ],
      },
      {
        id: "service_tickets",
        name: "service_tickets",
        columns: [
          { id: "t1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "t2", name: "requester_id", type: "BIGINT", isPk: false, isFk: true, notNull: true },
          { id: "t3", name: "ticket_code", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
          { id: "t4", name: "status", type: "ENUM", isPk: false, isFk: false, notNull: true },
          { id: "t5", name: "submitted_at", type: "TIMESTAMP", isPk: false, isFk: false, notNull: true },
        ],
      },
      {
        id: "ticket_logs",
        name: "ticket_logs",
        columns: [
          { id: "l1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "l2", name: "ticket_id", type: "BIGINT", isPk: false, isFk: true, notNull: true },
          { id: "l3", name: "actor_id", type: "BIGINT", isPk: false, isFk: true, notNull: true },
          { id: "l4", name: "note", type: "TEXT", isPk: false, isFk: false, notNull: false },
          { id: "l5", name: "created_at", type: "TIMESTAMP", isPk: false, isFk: false, notNull: true },
        ],
      },
    ],
    relations: [
      { id: "r1", fromEntityId: "users", toEntityId: "service_tickets", cardinality: "1:N", label: "submits" },
      { id: "r2", fromEntityId: "service_tickets", toEntityId: "ticket_logs", cardinality: "1:N", label: "records" },
      { id: "r3", fromEntityId: "users", toEntityId: "ticket_logs", cardinality: "1:N", label: "verifies" },
    ],
  },
  {
    id: "sme-ops",
    name: { id: "Operasional & Transaksi UMKM", en: "SME Operations & Ledger" },
    projectTitle: {
      id: "Sistem Kasir, Stok & Rekap Transaksi",
      en: "POS, Inventory & Transaction Ledger",
    },
    entities: [
      {
        id: "customers",
        name: "customers",
        columns: [
          { id: "c1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "c2", name: "name", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
          { id: "c3", name: "phone", type: "VARCHAR", isPk: false, isFk: false, notNull: false },
        ],
      },
      {
        id: "products",
        name: "products",
        columns: [
          { id: "p1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "p2", name: "sku", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
          { id: "p3", name: "price", type: "DECIMAL", isPk: false, isFk: false, notNull: true },
          { id: "p4", name: "is_active", type: "BOOLEAN", isPk: false, isFk: false, notNull: true },
        ],
      },
      {
        id: "orders",
        name: "orders",
        columns: [
          { id: "o1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "o2", name: "customer_id", type: "BIGINT", isPk: false, isFk: true, notNull: false },
          { id: "o3", name: "total_amount", type: "DECIMAL", isPk: false, isFk: false, notNull: true },
          { id: "o4", name: "ordered_at", type: "TIMESTAMP", isPk: false, isFk: false, notNull: true },
        ],
      },
      {
        id: "order_items",
        name: "order_items",
        columns: [
          { id: "oi1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "oi2", name: "order_id", type: "BIGINT", isPk: false, isFk: true, notNull: true },
          { id: "oi3", name: "product_id", type: "BIGINT", isPk: false, isFk: true, notNull: true },
          { id: "oi4", name: "qty", type: "BIGINT", isPk: false, isFk: false, notNull: true },
        ],
      },
    ],
    relations: [
      { id: "or1", fromEntityId: "customers", toEntityId: "orders", cardinality: "1:N", label: "places" },
      { id: "or2", fromEntityId: "orders", toEntityId: "order_items", cardinality: "1:N", label: "contains" },
      { id: "or3", fromEntityId: "products", toEntityId: "order_items", cardinality: "1:N", label: "referenced_in" },
    ],
  },
  {
    id: "saas-workspace",
    name: { id: "SaaS Workspace Multi-Tenant", en: "Multi-Tenant SaaS Workspace" },
    projectTitle: {
      id: "Platform Workspace & API Key Multi-Tenant",
      en: "Multi-Tenant SaaS Workspace & API Platform",
    },
    entities: [
      {
        id: "workspaces",
        name: "workspaces",
        columns: [
          { id: "w1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "w2", name: "slug", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
          { id: "w3", name: "plan_tier", type: "ENUM", isPk: false, isFk: false, notNull: true },
        ],
      },
      {
        id: "members",
        name: "members",
        columns: [
          { id: "m1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "m2", name: "workspace_id", type: "BIGINT", isPk: false, isFk: true, notNull: true },
          { id: "m3", name: "email", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
          { id: "m4", name: "role", type: "ENUM", isPk: false, isFk: false, notNull: true },
        ],
      },
      {
        id: "projects",
        name: "projects",
        columns: [
          { id: "pr1", name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
          { id: "pr2", name: "workspace_id", type: "BIGINT", isPk: false, isFk: true, notNull: true },
          { id: "pr3", name: "title", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
          { id: "pr4", name: "created_at", type: "TIMESTAMP", isPk: false, isFk: false, notNull: true },
        ],
      },
    ],
    relations: [
      { id: "sr1", fromEntityId: "workspaces", toEntityId: "members", cardinality: "1:N", label: "has" },
      { id: "sr2", fromEntityId: "workspaces", toEntityId: "projects", cardinality: "1:N", label: "owns" },
    ],
  },
];

function sanitizeIdent(value: string, fallback: string): string {
  const cleaned = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return cleaned || fallback;
}

function sqlColumnType(type: SqlType): string {
  switch (type) {
    case "BIGINT":
      return "BIGINT UNSIGNED";
    case "VARCHAR":
      return "VARCHAR(191)";
    case "TEXT":
      return "TEXT";
    case "DECIMAL":
      return "DECIMAL(14,2)";
    case "BOOLEAN":
      return "TINYINT(1)";
    case "TIMESTAMP":
      return "TIMESTAMP";
    case "ENUM":
      return "VARCHAR(64)";
  }
}

function mermaidSymbol(c: Cardinality): string {
  if (c === "1:1") return "||--||";
  if (c === "N:M") return "}o--o{";
  return "||--o{";
}

export function SystemSpecErdBuilder() {
  const { lang, t } = useLanguage();
  const router = useRouter();

  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [projectTitle, setProjectTitle] = useState<string>(PRESETS[0].projectTitle.id);
  const [entities, setEntities] = useState<EntityDef[]>(() => structuredClone(PRESETS[0].entities));
  const [relations, setRelations] = useState<RelationDef[]>(() => structuredClone(PRESETS[0].relations));
  const [activeEntityId, setActiveEntityId] = useState<string>(PRESETS[0].entities[0].id);
  const [exportTab, setExportTab] = useState<ExportTab>("mermaid");
  const [copied, setCopied] = useState(false);

  const [newTableName, setNewTableName] = useState("");
  const [relFrom, setRelFrom] = useState<string>(PRESETS[0].entities[0].id);
  const [relTo, setRelTo] = useState<string>(PRESETS[0].entities[1].id);
  const [relCard, setRelCard] = useState<Cardinality>("1:N");
  const [relLabel, setRelLabel] = useState("owns");

  const loadPreset = (preset: BlueprintPreset) => {
    const clonedEntities = structuredClone(preset.entities);
    const clonedRelations = structuredClone(preset.relations);
    setPresetId(preset.id);
    setProjectTitle(t(preset.projectTitle));
    setEntities(clonedEntities);
    setRelations(clonedRelations);
    setActiveEntityId(clonedEntities[0]?.id || "");
    setRelFrom(clonedEntities[0]?.id || "");
    setRelTo(clonedEntities[1]?.id || clonedEntities[0]?.id || "");
  };

  const addEntity = () => {
    const safeName = sanitizeIdent(newTableName, `table_${entities.length + 1}`);
    const id = `ent_${Date.now()}`;
    const next: EntityDef = {
      id,
      name: safeName,
      columns: [
        { id: `${id}_id`, name: "id", type: "BIGINT", isPk: true, isFk: false, notNull: true },
        { id: `${id}_name`, name: "name", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
        { id: `${id}_created`, name: "created_at", type: "TIMESTAMP", isPk: false, isFk: false, notNull: true },
      ],
    };
    setEntities((prev) => [...prev, next]);
    setActiveEntityId(id);
    setNewTableName("");
  };

  const removeEntity = (entityId: string) => {
    if (entities.length <= 1) return;
    const remaining = entities.filter((e) => e.id !== entityId);
    setEntities(remaining);
    setRelations((prev) => prev.filter((r) => r.fromEntityId !== entityId && r.toEntityId !== entityId));
    if (activeEntityId === entityId) {
      setActiveEntityId(remaining[0].id);
    }
  };

  const renameEntity = (entityId: string, name: string) => {
    setEntities((prev) => prev.map((e) => (e.id === entityId ? { ...e, name } : e)));
  };

  const addColumn = (entityId: string) => {
    const colId = `col_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setEntities((prev) =>
      prev.map((e) =>
        e.id === entityId
          ? {
              ...e,
              columns: [
                ...e.columns,
                { id: colId, name: "new_field", type: "VARCHAR", isPk: false, isFk: false, notNull: true },
              ],
            }
          : e
      )
    );
  };

  const updateColumn = (entityId: string, colId: string, patch: Partial<ColumnDef>) => {
    setEntities((prev) =>
      prev.map((e) =>
        e.id === entityId
          ? {
              ...e,
              columns: e.columns.map((c) => (c.id === colId ? { ...c, ...patch } : c)),
            }
          : e
      )
    );
  };

  const removeColumn = (entityId: string, colId: string) => {
    setEntities((prev) =>
      prev.map((e) =>
        e.id === entityId && e.columns.length > 1
          ? { ...e, columns: e.columns.filter((c) => c.id !== colId) }
          : e
      )
    );
  };

  const addRelation = () => {
    if (!relFrom || !relTo) return;
    setRelations((prev) => [
      ...prev,
      {
        id: `rel_${Date.now()}`,
        fromEntityId: relFrom,
        toEntityId: relTo,
        cardinality: relCard,
        label: sanitizeIdent(relLabel, "relates"),
      },
    ]);
  };

  const removeRelation = (relId: string) => {
    setRelations((prev) => prev.filter((r) => r.id !== relId));
  };

  const activeEntity = entities.find((e) => e.id === activeEntityId) || entities[0];

  const mermaidCode = useMemo(() => {
    const entityById = new Map(entities.map((e) => [e.id, e]));
    const lines: string[] = ["erDiagram"];

    for (const rel of relations) {
      const from = entityById.get(rel.fromEntityId);
      const to = entityById.get(rel.toEntityId);
      if (!from || !to) continue;
      const fromName = sanitizeIdent(from.name, "table_a").toUpperCase();
      const toName = sanitizeIdent(to.name, "table_b").toUpperCase();
      lines.push(`  ${fromName} ${mermaidSymbol(rel.cardinality)} ${toName} : "${rel.label || "links"}"`);
    }

    if (relations.length > 0) lines.push("");

    for (const ent of entities) {
      const entName = sanitizeIdent(ent.name, "entity").toUpperCase();
      lines.push(`  ${entName} {`);
      for (const col of ent.columns) {
        const colName = sanitizeIdent(col.name, "col");
        const keyFlags = [col.isPk ? "PK" : "", col.isFk ? "FK" : ""].filter(Boolean).join(",");
        lines.push(`    ${col.type} ${colName}${keyFlags ? ` ${keyFlags}` : ""}`);
      }
      lines.push("  }");
    }

    return lines.join("\n");
  }, [entities, relations]);

  const sqlCode = useMemo(() => {
    const entityById = new Map(entities.map((e) => [e.id, e]));
    const blocks: string[] = [
      `-- Schema Blueprint: ${projectTitle}`,
      "-- Generated by okiwinarto.com/lab System Spec & ERD Builder",
      "",
    ];

    for (const ent of entities) {
      const tableName = sanitizeIdent(ent.name, "entity");
      const pkCols = ent.columns.filter((c) => c.isPk).map((c) => sanitizeIdent(c.name, "id"));
      const colLines = ent.columns.map((col) => {
        const colName = sanitizeIdent(col.name, "col");
        const nn = col.notNull || col.isPk ? " NOT NULL" : " NULL";
        const autoInc = col.isPk && col.type === "BIGINT" ? " AUTO_INCREMENT" : "";
        return `  \`${colName}\` ${sqlColumnType(col.type)}${nn}${autoInc}`;
      });

      if (pkCols.length > 0) {
        colLines.push(`  PRIMARY KEY (${pkCols.map((k) => `\`${k}\``).join(", ")})`);
      }

      for (const rel of relations) {
        if (rel.toEntityId === ent.id && rel.fromEntityId !== ent.id) {
          const parent = entityById.get(rel.fromEntityId);
          const fkCol = ent.columns.find((c) => c.isFk);
          if (parent && fkCol) {
            const parentName = sanitizeIdent(parent.name, "parent");
            const fkName = sanitizeIdent(fkCol.name, "parent_id");
            colLines.push(
              `  CONSTRAINT \`fk_${tableName}_${fkName}\` FOREIGN KEY (\`${fkName}\`) REFERENCES \`${parentName}\` (\`id\`) ON DELETE CASCADE`
            );
          }
        }
      }

      blocks.push(`CREATE TABLE \`${tableName}\` (\n${colLines.join(",\n")}\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`);
      blocks.push("");
    }

    return blocks.join("\n");
  }, [entities, relations, projectTitle]);

  const srsMarkdown = useMemo(() => {
    const entityById = new Map(entities.map((e) => [e.id, e]));
    const entLines = entities.map(
      (e) =>
        `- **\`${sanitizeIdent(e.name, "entity")}\`** (${e.columns.length} cols): ${e.columns
          .map((c) => `\`${sanitizeIdent(c.name, "col")}\`${c.isPk ? " [PK]" : ""}${c.isFk ? " [FK]" : ""}`)
          .join(", ")}`
    );

    const relLines = relations
      .map((r) => {
        const from = entityById.get(r.fromEntityId);
        const to = entityById.get(r.toEntityId);
        if (!from || !to) return "";
        return `- \`${sanitizeIdent(from.name, "a")}\` **${r.cardinality}** \`${sanitizeIdent(to.name, "b")}\` (${r.label})`;
      })
      .filter(Boolean);

    return [
      `# System Specification: ${projectTitle}`,
      "",
      "## 1. Domain Entities",
      ...entLines,
      "",
      "## 2. Entity Relationships",
      ...(relLines.length > 0 ? relLines : ["- No relations defined yet."]),
      "",
      "## 3. Recommended Modules & Guardrails",
      "- Role-Based Access Control (RBAC) & strict FormRequest/Zod payload validation",
      "- Immutable audit trail for state-changing mutations",
      "- REST / Server Action endpoints with indexed foreign keys",
      "",
      "## 4. Mermaid ERD",
      "```mermaid",
      mermaidCode,
      "```",
    ].join("\n");
  }, [entities, relations, projectTitle, mermaidCode]);

  const activeOutput = exportTab === "mermaid" ? mermaidCode : exportTab === "sql" ? sqlCode : srsMarkdown;

  const svgLayout = useMemo(() => {
    const cardW = 220;
    const headerH = 30;
    const rowH = 19;
    const colGap = 70;
    const rowGap = 34;
    const padX = 24;
    const padY = 24;

    const nodes = entities.map((ent, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const height = headerH + ent.columns.length * rowH + 10;
      const x = padX + col * (cardW + colGap);
      return { ent, col, row, x, y: 0, width: cardW, height };
    });

    const rowHeights: number[] = [];
    for (const n of nodes) {
      rowHeights[n.row] = Math.max(rowHeights[n.row] || 0, n.height);
    }

    let currentY = padY;
    const rowY: number[] = [];
    for (let r = 0; r < rowHeights.length; r++) {
      rowY[r] = currentY;
      currentY += rowHeights[r] + rowGap;
    }

    for (const n of nodes) {
      n.y = rowY[n.row];
    }

    const totalWidth = entities.length > 1 ? padX * 2 + cardW * 2 + colGap : padX * 2 + cardW;
    const totalHeight = Math.max(240, currentY);
    const byId = new Map(nodes.map((n) => [n.ent.id, n]));

    return { nodes, byId, totalWidth, totalHeight, headerH, rowH };
  }, [entities]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleDownload = () => {
    const ext = exportTab === "sql" ? "sql" : "md";
    const content =
      exportTab === "mermaid"
        ? `\`\`\`mermaid\n${mermaidCode}\n\`\`\`\n`
        : activeOutput;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${sanitizeIdent(projectTitle, "system-blueprint")}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDiscussBlueprint = () => {
    const subject =
      lang === "id"
        ? `Diskusi Blueprint Sistem: ${projectTitle}`
        : `System Blueprint Inquiry: ${projectTitle}`;
    const body =
      lang === "id"
        ? `Halo Oki, saya baru saja menyusun skema database & spec awal di ERD Builder (/lab):\n\n${srsMarkdown}`
        : `Hi Oki, I drafted an initial database schema & spec in your ERD Builder (/lab):\n\n${srsMarkdown}`;
    router.push(`/contact?subject=${encodeURIComponent(subject)}&message=${encodeURIComponent(body)}`);
  };

  return (
    <div className="space-y-6">
      {/* Preset Bar & Project Title */}
      <div className="min-w-0 rounded-xl border border-hairline bg-surface p-5 shadow-editorial">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
              {lang === "id" ? "Preset Arsitektur" : "Architecture Presets"}
            </span>
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => loadPreset(p)}
                className={`min-h-[36px] rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                  presetId === p.id
                    ? "border-cobalt bg-cobalt-soft font-semibold text-cobalt"
                    : "border-hairline bg-paper text-muted hover:border-cobalt/50 hover:text-ink"
                }`}
              >
                {t(p.name)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => loadPreset(PRESETS[0])}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-muted hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <div className="mt-4">
          <label htmlFor="erd-project-title" className="font-mono text-xs font-semibold text-ink">
            {lang === "id" ? "Nama Sistem / Blueprint" : "System / Blueprint Name"}
          </label>
          <input
            id="erd-project-title"
            type="text"
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            className="mt-1.5 min-h-[38px] w-full min-w-0 rounded-lg border border-hairline bg-paper px-3.5 py-2 font-display text-sm font-semibold text-ink focus:border-cobalt focus:outline-none"
          />
        </div>
      </div>

      {/* Main Builder Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Entity & Relation Editor */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          {/* Entity List & Add */}
          <div className="min-w-0 rounded-xl border border-hairline bg-surface p-5 shadow-editorial">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 font-display text-sm font-bold text-ink">
                <Database className="h-4 w-4 text-cobalt" />
                <span>{lang === "id" ? "Daftar Tabel (Entities)" : "Tables (Entities)"}</span>
              </h2>
              <span className="font-mono text-xs text-muted tabular-nums">
                {entities.length} {lang === "id" ? "tabel" : "tables"}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {entities.map((ent) => {
                const active = ent.id === activeEntity?.id;
                return (
                  <button
                    key={ent.id}
                    type="button"
                    onClick={() => setActiveEntityId(ent.id)}
                    className={`min-h-[36px] rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                      active
                        ? "border-cobalt bg-cobalt text-white font-semibold"
                        : "border-hairline bg-paper text-ink hover:border-cobalt/50"
                    }`}
                  >
                    {sanitizeIdent(ent.name, "table")}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={newTableName}
                onChange={(e) => setNewTableName(e.target.value)}
                aria-label={lang === "id" ? "Nama tabel baru" : "New table name"}
                placeholder={lang === "id" ? "nama_tabel_baru..." : "new_table_name..."}
                className="min-h-[36px] w-full min-w-0 flex-1 rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-ink focus:border-cobalt focus:outline-none"
              />
              <button
                type="button"
                onClick={addEntity}
                className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1 rounded-md border border-cobalt/40 bg-cobalt-soft px-3 py-1.5 font-mono text-xs font-semibold text-cobalt hover:bg-cobalt hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{lang === "id" ? "Tabel" : "Table"}</span>
              </button>
            </div>
          </div>

          {/* Active Entity Column Editor */}
          {activeEntity && (
            <div className="min-w-0 rounded-xl border border-hairline bg-surface p-5 shadow-editorial">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <input
                  type="text"
                  value={activeEntity.name}
                  onChange={(e) => renameEntity(activeEntity.id, e.target.value)}
                  aria-label={lang === "id" ? "Nama entitas aktif" : "Active entity name"}
                  className="min-h-[36px] min-w-0 flex-1 rounded border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs font-bold text-ink focus:border-cobalt focus:outline-none"
                />
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => addColumn(activeEntity.id)}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded border border-hairline bg-elevated px-2.5 py-1.5 font-mono text-[11px] font-semibold text-ink hover:border-cobalt"
                  >
                    <Plus className="h-3 w-3 text-cobalt" />
                    <span>{lang === "id" ? "Kolom" : "Column"}</span>
                  </button>
                  {entities.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeEntity(activeEntity.id)}
                      aria-label={lang === "id" ? `Hapus tabel ${activeEntity.name}` : `Delete table ${activeEntity.name}`}
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded border border-hairline bg-paper text-muted hover:text-signal"
                      title={lang === "id" ? "Hapus tabel" : "Delete table"}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {activeEntity.columns.map((col, colIdx) => (
                  <div
                    key={col.id}
                    className="grid grid-cols-1 gap-2 rounded-lg border border-hairline bg-paper p-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                  >
                    <input
                      type="text"
                      value={col.name}
                      onChange={(e) => updateColumn(activeEntity.id, col.id, { name: e.target.value })}
                      aria-label={
                        lang === "id"
                          ? `Nama kolom ${colIdx + 1} pada ${activeEntity.name}`
                          : `Column ${colIdx + 1} name in ${activeEntity.name}`
                      }
                      className="min-h-[36px] w-full min-w-0 rounded border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-ink focus:border-cobalt focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                      <select
                        value={col.type}
                        onChange={(e) =>
                          updateColumn(activeEntity.id, col.id, { type: e.target.value as SqlType })
                        }
                        aria-label={
                          lang === "id"
                            ? `Tipe SQL untuk kolom ${col.name}`
                            : `SQL type for column ${col.name}`
                        }
                        className="min-h-[36px] min-w-0 flex-1 rounded border border-hairline bg-surface px-2 py-1 font-mono text-[11px] text-ink focus:border-cobalt focus:outline-none sm:flex-none"
                      >
                        {SQL_TYPES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        aria-pressed={col.isPk}
                        aria-label={
                          lang === "id"
                            ? `Tandai ${col.name} sebagai Primary Key`
                            : `Toggle Primary Key for ${col.name}`
                        }
                        onClick={() => updateColumn(activeEntity.id, col.id, { isPk: !col.isPk })}
                        className={`min-h-[36px] min-w-[36px] rounded border px-2 py-1 font-mono text-[11px] font-bold ${
                          col.isPk
                            ? "border-signal bg-signal-soft text-signal"
                            : "border-hairline bg-surface text-muted"
                        }`}
                      >
                        PK
                      </button>
                      <button
                        type="button"
                        aria-pressed={col.isFk}
                        aria-label={
                          lang === "id"
                            ? `Tandai ${col.name} sebagai Foreign Key`
                            : `Toggle Foreign Key for ${col.name}`
                        }
                        onClick={() => updateColumn(activeEntity.id, col.id, { isFk: !col.isFk })}
                        className={`min-h-[36px] min-w-[36px] rounded border px-2 py-1 font-mono text-[11px] font-bold ${
                          col.isFk
                            ? "border-cobalt bg-cobalt-soft text-cobalt"
                            : "border-hairline bg-surface text-muted"
                        }`}
                      >
                        FK
                      </button>
                      {activeEntity.columns.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeColumn(activeEntity.id, col.id)}
                          aria-label={
                            lang === "id" ? `Hapus kolom ${col.name}` : `Delete column ${col.name}`
                          }
                          className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded border border-hairline bg-surface text-muted hover:text-signal"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Relation Editor */}
          <div className="min-w-0 rounded-xl border border-hairline bg-surface p-5 shadow-editorial">
            <h2 className="inline-flex items-center gap-2 font-display text-sm font-bold text-ink">
              <GitBranch className="h-4 w-4 text-teal" />
              <span>{lang === "id" ? "Relasi Antar Tabel" : "Table Relations"}</span>
            </h2>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_84px_minmax(0,1fr)]">
              <select
                value={relFrom}
                onChange={(e) => setRelFrom(e.target.value)}
                aria-label={lang === "id" ? "Tabel asal relasi" : "Source relation table"}
                className="min-h-[36px] w-full min-w-0 rounded border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
              >
                {entities.map((e) => (
                  <option key={e.id} value={e.id}>
                    {sanitizeIdent(e.name, "table")}
                  </option>
                ))}
              </select>
              <select
                value={relCard}
                onChange={(e) => setRelCard(e.target.value as Cardinality)}
                aria-label={lang === "id" ? "Kardinalitas relasi" : "Relation cardinality"}
                className="min-h-[36px] w-full min-w-0 rounded border border-hairline bg-paper px-2 py-1.5 font-mono text-xs text-ink"
              >
                <option value="1:N">1:N</option>
                <option value="1:1">1:1</option>
                <option value="N:M">N:M</option>
              </select>
              <select
                value={relTo}
                onChange={(e) => setRelTo(e.target.value)}
                aria-label={lang === "id" ? "Tabel tujuan relasi" : "Target relation table"}
                className="min-h-[36px] w-full min-w-0 rounded border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
              >
                {entities.map((e) => (
                  <option key={e.id} value={e.id}>
                    {sanitizeIdent(e.name, "table")}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={relLabel}
                onChange={(e) => setRelLabel(e.target.value)}
                aria-label={lang === "id" ? "Label kata kerja relasi" : "Relation verb label"}
                placeholder="verb (owns, places...)"
                className="min-h-[36px] w-full min-w-0 flex-1 rounded border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
              />
              <button
                type="button"
                onClick={addRelation}
                className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1 rounded border border-teal/40 bg-teal-soft px-3 py-1.5 font-mono text-xs font-semibold text-teal hover:bg-teal hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{lang === "id" ? "Relasi" : "Link"}</span>
              </button>
            </div>

            {relations.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {relations.map((r) => {
                  const f = entities.find((e) => e.id === r.fromEntityId);
                  const tEnt = entities.find((e) => e.id === r.toEntityId);
                  if (!f || !tEnt) return null;
                  return (
                    <li
                      key={r.id}
                      className="flex items-center justify-between gap-2 rounded border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px] text-ink"
                    >
                      <span className="min-w-0 truncate">
                        {sanitizeIdent(f.name, "a")}{" "}
                        <span className="font-bold text-cobalt">{r.cardinality}</span>{" "}
                        {sanitizeIdent(tEnt.name, "b")} ({r.label})
                      </span>
                      <button
                        type="button"
                        onClick={() => removeRelation(r.id)}
                        className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded text-muted hover:text-signal"
                        aria-label={
                          lang === "id"
                            ? `Hapus relasi ${f.name} ke ${tEnt.name}`
                            : `Remove relation ${f.name} to ${tEnt.name}`
                        }
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Right: Live Blueprint SVG + Generated Artifacts */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {/* Interactive Blueprint SVG Canvas */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-hairline bg-blueprint text-white shadow-blueprint">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-4 py-2.5 font-mono text-[11px]">
              <span className="font-semibold text-[#93C5FD] tabular-nums">
                BLUEPRINT CANVAS · {entities.length} ENTITIES · {relations.length} RELATIONS
              </span>
              <span className="text-slate-300">SVG Live Preview</span>
            </div>

            <div className="max-w-full overflow-x-auto p-3">
              <svg
                viewBox={`0 0 ${svgLayout.totalWidth} ${svgLayout.totalHeight}`}
                className="h-auto w-full min-w-[460px]"
                role="img"
                aria-label="Live Entity Relationship Diagram"
              >
                <defs>
                  <pattern id="bpGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="rgba(147,197,253,0.12)"
                      strokeWidth="0.75"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#bpGrid)" />

                {/* Connector lines */}
                {relations.map((rel, rIdx) => {
                  const fromNode = svgLayout.byId.get(rel.fromEntityId);
                  const toNode = svgLayout.byId.get(rel.toEntityId);
                  if (!fromNode || !toNode) return null;

                  const x1 = fromNode.x + fromNode.width / 2;
                  const y1 = fromNode.y + fromNode.height / 2;
                  const x2 = toNode.x + toNode.width / 2;
                  const y2 = toNode.y + toNode.height / 2;
                  const mx = (x1 + x2) / 2 + (rIdx % 2 === 0 ? 14 : -14);
                  const my = (y1 + y2) / 2;

                  return (
                    <g key={rel.id}>
                      <path
                        d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                        fill="none"
                        stroke="#4F86FF"
                        strokeWidth="1.8"
                        strokeDasharray="4 3"
                      />
                      <rect
                        x={mx - 22}
                        y={my - 9}
                        width="44"
                        height="18"
                        rx="4"
                        fill="#0A1120"
                        stroke="#4F86FF"
                        strokeWidth="1"
                      />
                      <text
                        x={mx}
                        y={my + 3}
                        textAnchor="middle"
                        fill="#93C5FD"
                        fontSize="9"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {rel.cardinality}
                      </text>
                    </g>
                  );
                })}

                {/* Entity boxes */}
                {svgLayout.nodes.map((node) => {
                  const isActive = node.ent.id === activeEntity?.id;
                  return (
                    <g
                      key={node.ent.id}
                      onClick={() => setActiveEntityId(node.ent.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.width}
                        height={node.height}
                        rx="6"
                        fill="#101A2E"
                        stroke={isActive ? "#4F86FF" : "#2D4268"}
                        strokeWidth={isActive ? "2" : "1.2"}
                      />
                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.width}
                        height={svgLayout.headerH}
                        rx="6"
                        fill={isActive ? "#1D4ED8" : "#16233D"}
                      />
                      <text
                        x={node.x + 10}
                        y={node.y + 19}
                        fill="#EEF2F9"
                        fontSize="11"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {sanitizeIdent(node.ent.name, "table")}
                      </text>

                      {node.ent.columns.map((col, cIdx) => {
                        const rowY = node.y + svgLayout.headerH + 16 + cIdx * svgLayout.rowH;
                        const badgeColor = col.isPk ? "#F59E0B" : col.isFk ? "#4F86FF" : "#64748B";
                        const badgeLabel = col.isPk ? "PK" : col.isFk ? "FK" : "·";
                        return (
                          <g key={col.id}>
                            <text
                              x={node.x + 10}
                              y={rowY}
                              fill={badgeColor}
                              fontSize="9.5"
                              fontFamily="monospace"
                              fontWeight="bold"
                            >
                              {badgeLabel}
                            </text>
                            <text
                              x={node.x + 30}
                              y={rowY}
                              fill="#E2E8F0"
                              fontSize="10"
                              fontFamily="monospace"
                            >
                              {sanitizeIdent(col.name, "col").slice(0, 16)}
                            </text>
                            <text
                              x={node.x + node.width - 10}
                              y={rowY}
                              textAnchor="end"
                              fill="#94A3B8"
                              fontSize="9"
                              fontFamily="monospace"
                            >
                              {col.type}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Code & Spec Output Panel */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-hairline bg-surface shadow-editorial">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-elevated/70 px-4 py-2.5">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "mermaid", label: "Mermaid ERD" },
                    { id: "sql", label: "MySQL DDL" },
                    { id: "srs", label: "System Spec (SRS)" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setExportTab(tab.id)}
                    className={`min-h-[36px] rounded px-2.5 py-1.5 font-mono text-xs font-semibold transition ${
                      exportTab === tab.id
                        ? "bg-cobalt text-white"
                        : "text-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-hairline bg-surface px-2.5 py-1.5 font-mono text-xs font-medium text-ink hover:border-cobalt"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-teal" /> : <Copy className="h-3.5 w-3.5 text-cobalt" />}
                  <span>{copied ? (lang === "id" ? "Tersalin" : "Copied") : "Copy"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-hairline bg-surface px-2.5 py-1.5 font-mono text-xs font-medium text-ink hover:border-cobalt"
                >
                  <Download className="h-3.5 w-3.5 text-cobalt" />
                  <span>.{exportTab === "sql" ? "sql" : "md"}</span>
                </button>
              </div>
            </div>

            <pre className="max-h-72 max-w-full overflow-x-auto overflow-y-auto bg-paper p-4 font-mono text-xs leading-relaxed text-ink">
              <code>{activeOutput}</code>
            </pre>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-elevated/40 px-4 py-3">
              <span className="text-xs text-muted">
                {lang === "id"
                  ? "Ingin arsitektur ini direview atau langsung dibangun ke Laravel / Next.js?"
                  : "Want this schema reviewed or built into Laravel / Next.js?"}
              </span>
              <button
                type="button"
                onClick={handleDiscussBlueprint}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-cobalt px-4 py-2 font-display text-xs font-bold text-white transition hover:bg-cobalt-hover"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{lang === "id" ? "Diskusikan Blueprint Ini" : "Discuss This Blueprint"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
