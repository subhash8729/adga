"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import Youtube from "@tiptap/extension-youtube";
import {
  Bold,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Underline as UnderlineIcon,
  Youtube as YoutubeIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing your article...",
}: RichTextEditorProps) {
  const [uploading, setUploading] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" },
      }),
      Image.configure({ inline: false }),
      Youtube.configure({ width: 640, height: 360 }),
      Placeholder.configure({ placeholder }),
    ],
    content: value || "",
    onUpdate({ editor: e }) {
      onChange(e.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML() && value === "") {
      editor.commands.setContent("");
    }
  }, [editor, value]);

  if (!editor) {
    return (
      <div className="min-h-[300px] rounded-xl border border-gray-300 bg-gray-50 p-4 text-sm text-gray-400">
        Loading editor...
      </div>
    );
  }

  const addLink = () => {
    const url = window.prompt("Enter link URL:", "https://");
    if (!url) return;
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const addImageUrl = () => {
    const url = window.prompt("Enter image URL:", "https://");
    if (!url) return;
    editor.chain().focus().setImage({ src: url }).run();
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("bucket", "media");
      fd.append("folder", "articles");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        editor.chain().focus().setImage({ src: data.url }).run();
      } else {
        window.alert(data.error || "Image upload failed");
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const addYoutube = () => {
    const url = window.prompt("Enter YouTube video URL:");
    if (!url) return;
    editor.commands.setYoutubeVideo({ src: url });
  };

  const btn = (active: boolean) =>
    `inline-flex items-center gap-1 rounded border px-2.5 py-1.5 text-xs font-semibold transition ${
      active
        ? "border-[#4f2eff] bg-[#4f2eff] text-white"
        : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-300 bg-white">
      {/* Toolbar mirroring screenshot */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-gray-200 bg-gray-50 p-2.5">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={btn(editor.isActive("bold"))}
          title="Bold"
        >
          <Bold className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={btn(editor.isActive("italic"))}
          title="Italic"
        >
          <Italic className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={btn(editor.isActive("underline"))}
          title="Underline"
        >
          <UnderlineIcon className="h-3.5 w-3.5" />
        </button>

        <span className="mx-1 h-5 w-px bg-gray-300" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={btn(editor.isActive("heading", { level: 1 }))}
        >
          <Heading1 className="h-3.5 w-3.5" /> H1
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={btn(editor.isActive("heading", { level: 2 }))}
        >
          <Heading2 className="h-3.5 w-3.5" /> H2
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={btn(editor.isActive("heading", { level: 3 }))}
        >
          <Heading3 className="h-3.5 w-3.5" /> H3
        </button>

        <span className="mx-1 h-5 w-px bg-gray-300" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={btn(editor.isActive("bulletList"))}
          title="Bullet list"
        >
          <List className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={btn(editor.isActive("orderedList"))}
          title="Numbered list"
        >
          <ListOrdered className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={btn(editor.isActive("blockquote"))}
          title="Quote"
        >
          <Quote className="h-3.5 w-3.5" />
        </button>

        <span className="mx-1 h-5 w-px bg-gray-300" />

        <button type="button" onClick={addLink} className={btn(editor.isActive("link"))}>
          <Link2 className="h-3.5 w-3.5" /> Link
        </button>
        <button type="button" onClick={addImageUrl} className={btn(false)}>
          <ImagePlus className="h-3.5 w-3.5" /> URL
        </button>
        <label className={`${btn(false)} cursor-pointer`}>
          <ImagePlus className="h-3.5 w-3.5" />
          {uploading ? "Uploading..." : "File"}
          <input
            type="file"
            accept="image/*"
            onChange={uploadImage}
            className="hidden"
          />
        </label>
        <button type="button" onClick={addYoutube} className={btn(false)}>
          <YoutubeIcon className="h-3.5 w-3.5 text-red-600" /> YouTube
        </button>
      </div>

      <EditorContent
        editor={editor}
        className="prose-article max-h-[520px] min-h-[280px] overflow-y-auto p-4 text-sm"
      />
    </div>
  );
}
