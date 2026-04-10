import { PageHeader } from "@/components/admin/page-header";
import { MemberInviteClient } from "./invite-client";

export default function MemberInvitePage() {
  return (
    <>
      <PageHeader
        title="邀请会员"
        description="生成会员入驻邀请链接与二维码；右侧为入驻表单预览，表单项可在「申请设置」中配置。"
      />
      <MemberInviteClient />
    </>
  );
}
