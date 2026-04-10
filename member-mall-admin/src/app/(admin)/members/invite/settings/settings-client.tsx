"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MEMBER_ONBOARDING_FIELDS } from "@/lib/member-onboarding-fields";
import {
  loadEnabledFieldIds,
  saveEnabledFieldIds,
} from "@/lib/member-onboarding-storage";

export function MemberInviteSettingsClient() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const f of MEMBER_ONBOARDING_FIELDS) {
      init[f.id] = true;
    }
    return init;
  });

  useEffect(() => {
    const stored = loadEnabledFieldIds();
    if (stored) {
      setEnabled((prev) => ({ ...prev, ...stored }));
    }
  }, []);

  const enabledCount = useMemo(
    () => Object.values(enabled).filter(Boolean).length,
    [enabled],
  );

  function toggle(id: string) {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <>
      <div className="mb-4 flex items-center gap-3">
        <Link
          href="/members/invite"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← 返回邀请会员
        </Link>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          会员入驻 · 表单项开关
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          勾选后字段将出现在邀请页与会员端入驻表单中；必填项关闭后不再校验。
        </p>
        <ul className="mt-6 divide-y divide-zinc-100 dark:divide-zinc-800">
          {MEMBER_ONBOARDING_FIELDS.map((f) => (
            <li
              key={f.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0"
            >
              <div>
                <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {f.name}
                </span>
                <span className="ml-2 text-xs text-zinc-500">
                  {f.group}
                  {f.required ? " · 默认必填" : " · 选填"}
                </span>
              </div>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={enabled[f.id] ?? false}
                  onChange={() => toggle(f.id)}
                  className="rounded border-zinc-300"
                />
                启用
              </label>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => saveEnabledFieldIds(enabled)}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            保存设置
          </button>
          <span className="text-sm text-zinc-500">
            当前已启用 {enabledCount} 个表单项
          </span>
        </div>
      </div>
    </>
  );
}
