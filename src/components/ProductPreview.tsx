"use client";

import { useRef, useState } from "react";
import { AlertTriangle, Boxes, Check, Code2, Container, MousePointer2, ShieldAlert, ShipWheel, Wind } from "lucide-react";

const previews = [
  {
    label: "Architecture Graph",
    file: "main.tf",
    heading: "Infrastructure graph",
    description: "4 resources · 3 relationships",
    lines: [
      ["01", "resource \"aws_vpc\" \"core\" {", "plain"],
      ["02", "  cidr_block = \"10.0.0.0/16\"", "plain"],
      ["03", "}", "plain"],
      ["04", "resource \"aws_security_group\" \"api\" {", "plain"],
      ["05", "  ingress {", "plain"],
      ["06", "    cidr_blocks = [\"0.0.0.0/0\"]", "risk"],
      ["07", "  }", "plain"],
      ["08", "}", "plain"],
    ],
    nodes: [
      { name: "VPC", detail: "aws_vpc.core", x: 18, y: 42, status: "safe" },
      { name: "Security group", detail: "aws_security_group.api", x: 52, y: 17, status: "risk" },
      { name: "EC2 instance", detail: "aws_instance.app", x: 53, y: 67, status: "safe" },
      { name: "S3 bucket", detail: "aws_s3_bucket.logs", x: 84, y: 42, status: "safe" },
    ],
  },
  {
    label: "Security Risks",
    file: "main.tf",
    heading: "Security findings",
    description: "1 high risk · 2 checks passed",
    lines: [
      ["01", "resource \"aws_security_group\" \"api\" {", "plain"],
      ["02", "  ingress {", "plain"],
      ["03", "    from_port   = 22", "risk"],
      ["04", "    to_port     = 22", "risk"],
      ["05", "    protocol    = \"tcp\"", "plain"],
      ["06", "    cidr_blocks = [\"0.0.0.0/0\"]", "risk"],
      ["07", "  }", "plain"],
      ["08", "}", "plain"],
    ],
    findings: true,
  },
  {
    label: "Dependency Map",
    file: "deployment.yaml",
    heading: "Workload dependencies",
    description: "4 workloads · 3 connections",
    lines: [
      ["01", "apiVersion: apps/v1", "plain"],
      ["02", "kind: Deployment", "plain"],
      ["03", "metadata:", "plain"],
      ["04", "  name: api-server", "plain"],
      ["05", "spec:", "plain"],
      ["06", "  template:", "plain"],
      ["07", "    containers:", "plain"],
      ["08", "      - name: api", "plain"],
    ],
    nodes: [
      { name: "Ingress", detail: "public gateway", x: 18, y: 42, status: "safe" },
      { name: "Service", detail: "api-service", x: 50, y: 42, status: "safe" },
      { name: "Deployment", detail: "api-server", x: 82, y: 20, status: "safe" },
      { name: "ConfigMap", detail: "api-config", x: 82, y: 68, status: "safe" },
    ],
  },
] as const;

const stack = [
  { name: "Terraform", icon: Boxes },
  { name: "Kubernetes", icon: ShipWheel },
  { name: "Docker", icon: Container },
  { name: "VS Code", icon: Code2 },
  { name: "Cursor", icon: MousePointer2 },
  { name: "Windsurf", icon: Wind },
];

export function ProductPreview() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const preview = previews[active];

  function onTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? (index + 1) % previews.length : event.key === "ArrowLeft" ? (index + previews.length - 1) % previews.length : event.key === "Home" ? 0 : event.key === "End" ? previews.length - 1 : -1;
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-20 relative z-10">
      <div className="preview-frame">
        <div className="preview-window">
          <div className="preview-titlebar">
            <div className="flex items-center gap-1.5" aria-hidden="true"><span className="window-dot bg-[#fb7185]" /><span className="window-dot bg-[#fbbf24]" /><span className="window-dot bg-[#4ade80]" /></div>
            <span className="text-xs font-medium text-slate-300 tracking-wide">InfraMind · workspace</span>
            <span className="text-xs text-slate-500 hidden sm:block">main.tf</span>
          </div>
          <div role="tablist" aria-label="InfraMind preview" className="preview-tabs">
            {previews.map((item, index) => (
              <button key={item.label} ref={(node) => { tabs.current[index] = node; }} role="tab" id={`preview-tab-${index}`} aria-controls="preview-panel" aria-selected={active === index} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => onTabKeyDown(event, index)} className={`preview-tab ${active === index ? "is-active" : ""}`} type="button">{item.label}</button>
            ))}
          </div>
          <div role="tabpanel" id="preview-panel" aria-labelledby={`preview-tab-${active}`} className="preview-content">
            <div className="preview-editor">
              <div className="preview-pane-heading"><Code2 className="w-4 h-4 text-sky-400" /><span>{preview.file}</span><span className="ml-auto text-xs text-slate-500 hidden sm:block">{active === 2 ? "YAML" : "Terraform"}</span></div>
              <div className="preview-code" aria-label={`Sample ${preview.file} source code`}>
                {preview.lines.map(([number, code, status]) => <div key={number} className={`code-line ${status === "risk" ? "code-risk" : ""}`}><span className="code-number">{number}</span><code>{code}</code></div>)}
              </div>
              <div className="editor-status"><span className="w-2 h-2 rounded-full bg-emerald-400" /> InfraMind analysis complete</div>
            </div>
            <div className="preview-results">
              <div className="preview-pane-heading"><span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" /><span>{preview.heading}</span><span className="ml-auto text-xs text-slate-500 hidden sm:block">LIVE PREVIEW</span></div>
              <div className="preview-result-body">
                <p className="preview-description">{preview.description}</p>
                {"findings" in preview ? (
                  <div className="findings-list">
                    <div className="finding-card finding-risk"><ShieldAlert className="w-5 h-5 text-amber-300 shrink-0" /><div><strong>SSH open to the internet</strong><p>Port 22 allows traffic from 0.0.0.0/0. Restrict access to a trusted CIDR range.</p><span>main.tf:3–6 · High risk</span></div></div>
                    <div className="finding-card"><Check className="w-5 h-5 text-emerald-400 shrink-0" /><div><strong>VPC network isolated</strong><p>Resources are scoped within the expected network.</p></div></div>
                    <div className="finding-card"><Check className="w-5 h-5 text-emerald-400 shrink-0" /><div><strong>Encryption configured</strong><p>Storage encryption is enabled for this workspace.</p></div></div>
                  </div>
                ) : (
                  <div className="graph-canvas" aria-label={preview.nodes.map((node) => node.name).join(", ")}>
                    <svg className="graph-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={active === 0 ? "M18 42 L52 17 M18 42 L53 67 M53 67 L84 42" : "M18 42 L50 42 M50 42 L82 20 M50 42 L82 68"} /></svg>
                    {preview.nodes.map((node) => <div key={node.name} className={`graph-node ${node.status === "risk" ? "graph-node-risk" : ""}`} style={{ left: `${node.x}%`, top: `${node.y}%` }}><span className="graph-node-icon">{node.status === "risk" ? <AlertTriangle className="w-4 h-4" /> : <Boxes className="w-4 h-4" />}</span><span><strong>{node.name}</strong><small>{node.detail}</small></span></div>)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="compatibility-strip"><p>Works seamlessly with</p><div className="compatibility-items">{stack.map(({ name, icon: Icon }) => <div key={name} className="compatibility-item"><Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" /><span>{name}</span></div>)}</div></div>
    </div>
  );
}
