"use client";

import { useState } from "react";
import { Button, Tag } from "@sakurakit/ui/next";

type TagsDemoProps = {
  tags: string[];
  removeLabel: string;
  restoreLabel: string;
};

const TagsDemo = ({ tags, removeLabel, restoreLabel }: TagsDemoProps) => {
  const [shown, setShown] = useState(tags);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {shown.map((tag) => (
        <Tag key={tag} removeLabel={`${removeLabel} ${tag}`} onRemove={() => setShown((current) => current.filter((item) => item !== tag))}>
          {tag}
        </Tag>
      ))}
      {shown.length < tags.length && (
        <Button variant="ghost" size="sm" onClick={() => setShown(tags)}>
          {restoreLabel}
        </Button>
      )}
    </div>
  );
};

export default TagsDemo;
