"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, FileText } from "lucide-react";

interface DocumentChecklistProps {
    documents: { name: string; required: boolean }[];
}

export default function DocumentChecklist({
    documents,
}: DocumentChecklistProps) {
    const [checked, setChecked] = useState<Set<string>>(new Set());

    const toggle = (docName: string) => {
        setChecked((prev) => {
            const next = new Set(prev);
            if (next.has(docName)) {
                next.delete(docName);
            } else {
                next.add(docName);
            }
            return next;
        });
    };

    const checkedCount = checked.size;
    const totalCount = documents.length;

    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-coral" />
                    필요 서류 체크리스트
                </h3>
                <span className="text-xs text-gray-400 font-medium">
                    {checkedCount}/{totalCount} 준비완료
                </span>
            </div>

            <div className="space-y-2">
                {documents.map((doc, i) => (
                    <motion.button
                        key={doc.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => toggle(doc.name)}
                        className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-50 transition-colors text-left"
                    >
                        <div
                            className={`flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${checked.has(doc.name)
                                    ? "bg-coral border-coral"
                                    : "border-gray-200"
                                }`}
                        >
                            {checked.has(doc.name) && (
                                <Check className="w-3 h-3 text-white" />
                            )}
                        </div>
                        <span
                            className={`text-sm flex-1 ${checked.has(doc.name)
                                    ? "text-gray-400 line-through"
                                    : "text-gray-700"
                                }`}
                        >
                            {doc.name}
                        </span>
                        {doc.required && (
                            <span className="text-[10px] font-bold text-coral bg-coral-50 px-1.5 py-0.5 rounded">
                                필수
                            </span>
                        )}
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
