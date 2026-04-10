import { PageHeader } from "@/components/admin/page-header";
import { MemberInviteSettingsClient } from "./settings-client";

export default function MemberInviteSettingsPage() {
  return (
    <>
      <PageHeader
        title="申请设置"
        description="配置会员入驻表单展示字段，与「邀请会员」中的表单预览保持一致。"
      />
      <MemberInviteSettingsClient />
    </>
  );
}
