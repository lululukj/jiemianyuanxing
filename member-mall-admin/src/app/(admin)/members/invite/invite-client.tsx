"use client";

import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { useCallback, useEffect, useState } from "react";
import {
  MEMBER_ONBOARDING_FIELDS,
  groupFields,
  type MemberOnboardingField,
} from "@/lib/member-onboarding-fields";
import { loadEnabledFieldIds } from "@/lib/member-onboarding-storage";
import { buildInviteUrl } from "@/lib/invite-token";

export function MemberInviteClient() {
  const [copied, setCopied] = useState(false);
  const [inviteUrl, setInviteUrl] = useState("");
  const [visibleFields, setVisibleFields] = useState<MemberOnboardingField[]>(
    MEMBER_ONBOARDING_FIELDS,
  );

  const regenerate = useCallback(() => {
    setInviteUrl(buildInviteUrl());
    setCopied(false);
  }, []);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  useEffect(() => {
    const stored = loadEnabledFieldIds();
    if (!stored) return;
    const filtered = MEMBER_ONBOARDING_FIELDS.filter(
      (f) => stored[f.id] !== false,
    );
    if (filtered.length > 0) setVisibleFields(filtered);
  }, []);

  async function handleCopy() {
    if (!inviteUrl) return;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const grouped = groupFields(visibleFields);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          <span aria-hidden>🔗</span>
          分享邀请
        </div>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          链接含一次性校验参数，请勿公开发布至非可信渠道。每次进入本页或点击重新生成会得到新的随机
          token。
        </p>
        <div className="mt-4 flex gap-2">
          <input
            readOnly
            value={inviteUrl}
            placeholder="正在生成邀请链接…"
            className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          />
          <button
            type="button"
            onClick={handleCopy}
            disabled={!inviteUrl}
            className="shrink-0 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800"
          >
            {copied ? "已复制" : "复制"}
          </button>
        </div>
        <div className="mt-8 flex flex-col items-center">
          <div className="rounded-xl border-2 border-zinc-200 bg-white p-3 dark:border-zinc-600">
            {inviteUrl ? (
              <QRCodeSVG
                value={inviteUrl}
                size={192}
                level="M"
                includeMargin
                bgColor="#ffffff"
                fgColor="#000000"
              />
            ) : (
              <div
                className="flex h-48 w-48 items-center justify-center bg-zinc-100 text-xs text-zinc-500 dark:bg-zinc-800"
                aria-hidden
              >
                生成中…
              </div>
            )}
          </div>
          <p className="mt-3 text-center text-xs text-zinc-500">扫码打开邀请页</p>
          <button
            type="button"
            onClick={regenerate}
            className="mt-3 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            重新生成链接与二维码
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-zinc-500">
          请通过官方客服、合同指定邮箱或线下物料分发本邀请。
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <Link
            href="/members/invite/settings"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <span aria-hidden>⚙</span>
            申请设置
          </Link>
          <span className="text-sm text-zinc-500">
            当前已启用 {visibleFields.length} 个表单项
          </span>
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          表单预览
        </h2>
        <p className="mt-1 text-xs text-zinc-500">
          以下为会员入驻页展示效果，仅包含已启用的字段（与申请设置一致）。
        </p>
        <div className="mt-4 space-y-6">
          {Array.from(grouped.entries()).map(([groupName, fields]) => (
            <div key={groupName}>
              <h3 className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                {groupName}
              </h3>
              <div className="mt-3 space-y-4">
                {fields.map((f) => (
                  <div key={f.id}>
                    <label className="text-sm text-zinc-700 dark:text-zinc-300">
                      {f.name}
                      {f.required ? (
                        <span className="ml-0.5 text-red-500">*</span>
                      ) : null}
                    </label>
                    {f.inputType === "select" ? (
                      <div className="mt-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800">
                        {f.options?.join(" / ")}
                      </div>
                    ) : (
                      <div className="mt-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800">
                        {f.placeholder}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
