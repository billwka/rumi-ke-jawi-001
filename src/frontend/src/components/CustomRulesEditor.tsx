import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CustomRule } from "@/lib/transliteration";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

interface CustomRulesEditorProps {
  rules: CustomRule[];
  onAdd: (rumi: string, jawi: string) => void;
  onUpdate: (id: string, rumi: string, jawi: string) => void;
  onDelete: (id: string) => void;
}

interface RuleFormState {
  rumi: string;
  jawi: string;
  error: string;
}

const emptyForm: RuleFormState = { rumi: "", jawi: "", error: "" };

function validateRule(rumi: string, jawi: string): string {
  if (!rumi.trim()) return "Rumi pattern is required.";
  if (!jawi.trim()) return "Jawi replacement is required.";
  return "";
}

interface RuleCardProps {
  rule: CustomRule;
  index: number;
  onUpdate: (id: string, rumi: string, jawi: string) => void;
  onDelete: (id: string) => void;
}

function RuleCard({ rule, index, onUpdate, onDelete }: RuleCardProps) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<RuleFormState>(emptyForm);

  const startEdit = () => {
    setForm({ rumi: rule.rumi, jawi: rule.jawi, error: "" });
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setForm(emptyForm);
  };

  const saveEdit = () => {
    const error = validateRule(form.rumi, form.jawi);
    if (error) {
      setForm((f) => ({ ...f, error }));
      return;
    }
    onUpdate(rule.id, form.rumi, form.jawi);
    setEditing(false);
    setForm(emptyForm);
  };

  if (editing) {
    return (
      <div
        data-ocid={`rules.item.${index}`}
        className="rounded-lg border border-primary/40 bg-card p-4 flex flex-col gap-3 shadow-sm"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor={`edit-rumi-${index}`} className="text-label-sm">
            Rumi Pattern
          </label>
          <Input
            id={`edit-rumi-${index}`}
            data-ocid={`rules.rumi_input.${index}`}
            value={form.rumi}
            onChange={(e) =>
              setForm((f) => ({ ...f, rumi: e.target.value, error: "" }))
            }
            placeholder="e.g., saya"
            className="font-body"
            dir="ltr"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`edit-jawi-${index}`} className="text-label-sm">
            Jawi Output
          </label>
          <Input
            id={`edit-jawi-${index}`}
            data-ocid={`rules.jawi_input.${index}`}
            value={form.jawi}
            onChange={(e) =>
              setForm((f) => ({ ...f, jawi: e.target.value, error: "" }))
            }
            placeholder="e.g., سايا"
            className="font-body text-right"
            dir="rtl"
          />
        </div>
        {form.error && (
          <p
            data-ocid={`rules.field_error.${index}`}
            className="text-xs text-destructive"
          >
            {form.error}
          </p>
        )}
        <div className="flex gap-2 pt-1">
          <Button
            data-ocid={`rules.save_button.${index}`}
            size="sm"
            onClick={saveEdit}
            className="gap-1 bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Check size={14} />
            Save
          </Button>
          <Button
            data-ocid={`rules.cancel_button.${index}`}
            size="sm"
            variant="outline"
            onClick={cancelEdit}
            className="gap-1"
          >
            <X size={14} />
            Cancel
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-ocid={`rules.item.${index}`}
      className="rounded-lg border border-border bg-card p-4 flex flex-col gap-2 hover:border-accent/40 transition-smooth"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1 min-w-0">
          <p className="text-sm text-foreground">
            <span className="font-semibold text-muted-foreground">
              Rumi Pattern:{" "}
            </span>
            <span className="font-mono text-sm">{rule.rumi}</span>
          </p>
          <p className="text-sm text-foreground">
            <span className="font-semibold text-muted-foreground">
              Jawi Output:{" "}
            </span>
            <span dir="rtl" lang="ms-Arab" className="font-body">
              {rule.jawi}
            </span>
          </p>
        </div>
        <Badge
          variant="outline"
          className="text-xs border-accent/40 text-accent shrink-0 font-label-sm"
        >
          Custom
        </Badge>
      </div>
      <div className="flex gap-2 pt-1">
        <Button
          data-ocid={`rules.edit_button.${index}`}
          size="sm"
          variant="outline"
          onClick={startEdit}
          className="gap-1 text-xs h-7 px-2"
          aria-label={`Edit rule: ${rule.rumi} → ${rule.jawi}`}
        >
          <Pencil size={12} />
          Edit
        </Button>
        <Button
          data-ocid={`rules.delete_button.${index}`}
          size="sm"
          variant="outline"
          onClick={() => onDelete(rule.id)}
          className="gap-1 text-xs h-7 px-2 border-destructive/30 text-destructive hover:bg-destructive/10 hover:border-destructive/60"
          aria-label={`Delete rule: ${rule.rumi} → ${rule.jawi}`}
        >
          <Trash2 size={12} />
          Delete
        </Button>
      </div>
    </div>
  );
}

interface AddRuleFormProps {
  onAdd: (rumi: string, jawi: string) => void;
  onCancel: () => void;
}

function AddRuleForm({ onAdd, onCancel }: AddRuleFormProps) {
  const [form, setForm] = useState<RuleFormState>(emptyForm);

  const handleSubmit = () => {
    const error = validateRule(form.rumi, form.jawi);
    if (error) {
      setForm((f) => ({ ...f, error }));
      return;
    }
    onAdd(form.rumi, form.jawi);
    setForm(emptyForm);
    onCancel();
  };

  return (
    <div
      data-ocid="rules.add_form"
      className="rounded-lg border border-dashed border-primary/50 bg-card p-4 flex flex-col gap-3"
    >
      <h3 className="text-sm font-semibold text-foreground font-display">
        Add New Rule
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-rumi" className="text-label-sm">
            Rumi Pattern
          </label>
          <Input
            id="new-rumi"
            data-ocid="rules.new_rumi_input"
            value={form.rumi}
            onChange={(e) =>
              setForm((f) => ({ ...f, rumi: e.target.value, error: "" }))
            }
            placeholder="e.g., saya"
            dir="ltr"
            className="font-body"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-jawi" className="text-label-sm">
            Jawi Output
          </label>
          <Input
            id="new-jawi"
            data-ocid="rules.new_jawi_input"
            value={form.jawi}
            onChange={(e) =>
              setForm((f) => ({ ...f, jawi: e.target.value, error: "" }))
            }
            placeholder="e.g., سايا"
            dir="rtl"
            className="font-body text-right"
          />
        </div>
      </div>
      {form.error && (
        <p
          data-ocid="rules.add_field_error"
          className="text-xs text-destructive"
        >
          {form.error}
        </p>
      )}
      <div className="flex gap-2">
        <Button
          data-ocid="rules.add_submit_button"
          size="sm"
          onClick={handleSubmit}
          className="gap-1.5 bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Check size={14} />
          Add Rule
        </Button>
        <Button
          data-ocid="rules.add_cancel_button"
          size="sm"
          variant="outline"
          onClick={() => {
            setForm(emptyForm);
            onCancel();
          }}
          className="gap-1"
        >
          <X size={14} />
          Cancel
        </Button>
      </div>
    </div>
  );
}

export function CustomRulesEditor({
  rules,
  onAdd,
  onUpdate,
  onDelete,
}: CustomRulesEditorProps) {
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <section aria-label="Custom Transliteration Rules" className="w-full">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="text-title-md font-display text-foreground">
            Custom Transliteration Rules
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Define specific overrides or rules for unique words.
          </p>
        </div>
        {rules.length > 0 && (
          <Badge
            variant="secondary"
            className="shrink-0 mt-1 tabular-nums"
            aria-label={`${rules.length} custom rules active`}
          >
            {rules.length} rule{rules.length !== 1 ? "s" : ""}
          </Badge>
        )}
      </div>

      {rules.length === 0 && !showAddForm && (
        <div
          data-ocid="rules.empty_state"
          className="rounded-lg border border-dashed border-border bg-muted/20 py-10 flex flex-col items-center gap-3 text-center"
        >
          <p className="text-muted-foreground text-sm max-w-xs">
            No custom rules yet. Add your first rule to override the default
            transliteration for specific words.
          </p>
          <Button
            data-ocid="rules.add_first_button"
            size="sm"
            variant="outline"
            onClick={() => setShowAddForm(true)}
            className="gap-1.5 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent/60"
          >
            <Plus size={14} />
            Add New Rule
          </Button>
        </div>
      )}

      {rules.length > 0 && (
        <div
          data-ocid="rules.list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4"
        >
          {rules.map((rule, index) => (
            <RuleCard
              key={rule.id}
              rule={rule}
              index={index + 1}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {showAddForm ? (
        <AddRuleForm onAdd={onAdd} onCancel={() => setShowAddForm(false)} />
      ) : rules.length > 0 ? (
        <button
          type="button"
          data-ocid="rules.add_button"
          onClick={() => setShowAddForm(true)}
          className="w-full rounded-lg border border-dashed border-border hover:border-accent/50 bg-muted/10 hover:bg-accent/5 py-4 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth group"
          aria-label="Add new custom rule"
        >
          <Plus
            size={16}
            className="group-hover:scale-110 transition-transform duration-200"
            aria-hidden="true"
          />
          Add New Rule
        </button>
      ) : null}
    </section>
  );
}
