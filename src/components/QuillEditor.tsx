
// QuillEditor.tsx
"use client";
import React, { useEffect, useRef } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

interface Props { value: string; onChange: (v: string) => void; placeholder?: string; }
export default function QuillEditor({ value, onChange, placeholder }: Props) {
    const ref = useRef<HTMLDivElement | null>(null);
    const quillRef = useRef<Quill | null>(null);

    useEffect(() => {
        if (!ref.current) return;
        quillRef.current = new Quill(ref.current, {
            theme: "snow",
            placeholder: placeholder ?? "Write your article...",
            modules: {
                toolbar: [
                    [{ header: [1, 2, false] }],
                    ["bold", "italic", "underline"],
                    [{ list: "ordered" }, { list: "bullet" }],
                    ["link"],
                    ["clean"],
                ],
            },
        });

        if (quillRef.current instanceof Quill) {
            quillRef.current.on("text-change", () => {
                onChange(quillRef.current!.root.innerHTML);
            });
        }

        // set initial content
        if (value) {
            if (quillRef.current instanceof Quill) {
                quillRef.current.root.innerHTML = value;
            }
        }

        return () => {
            quillRef.current?.off("text-change");
            quillRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // sync external changes to editor
    useEffect(() => {
        if (quillRef.current && !(quillRef.current instanceof Quill) || quillRef.current.root.innerHTML !== value) {
            if (quillRef.current instanceof Quill) {
                quillRef.current.root.innerHTML = value ?? "";
            }
        }
    }, [value]);

    return <div ref={ref} className="mb-2" />;
}
