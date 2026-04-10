/** 会员入驻表单字段定义（与「申请设置」联动） */
export type MemberOnboardingField = {
  id: string;
  name: string;
  group: string;
  required: boolean;
  placeholder: string;
  inputType?: "text" | "tel" | "select";
  options?: string[];
};

export const MEMBER_ONBOARDING_FIELDS: MemberOnboardingField[] = [
  {
    id: "nickname",
    name: "会员昵称",
    group: "会员基础信息",
    required: true,
    placeholder: "与对外展示名称一致",
  },
  {
    id: "phone",
    name: "手机号",
    group: "会员基础信息",
    required: true,
    placeholder: "用于登录与短信通知",
    inputType: "tel",
  },
  {
    id: "shoe_size",
    name: "常用鞋码",
    group: "会员基础信息",
    required: false,
    placeholder: "如：42 / 女 38",
  },
  {
    id: "member_type",
    name: "会员类型",
    group: "主体与资质",
    required: true,
    placeholder: "",
    inputType: "select",
    options: ["个人", "企业采购"],
  },
  {
    id: "company_name",
    name: "企业全称",
    group: "主体与资质",
    required: true,
    placeholder: "营业执照主体名称（企业必填）",
  },
  {
    id: "credit_code",
    name: "统一社会信用代码",
    group: "主体与资质",
    required: true,
    placeholder: "18 位",
  },
  {
    id: "legal_name",
    name: "法定代表人 / 联系人",
    group: "主体与资质",
    required: true,
    placeholder: "真实姓名",
  },
  {
    id: "category_interest",
    name: "主营/感兴趣的品类",
    group: "补充信息",
    required: false,
    placeholder: "如：运动鞋、童装、团购渠道",
  },
  {
    id: "annual_purchase",
    name: "预计年采购额（万元）",
    group: "补充信息",
    required: false,
    placeholder: "选填",
  },
  {
    id: "remark",
    name: "补充说明",
    group: "补充信息",
    required: false,
    placeholder: "合作意向、渠道说明等",
  },
];

export function groupFields(fields: MemberOnboardingField[]) {
  const map = new Map<string, MemberOnboardingField[]>();
  for (const f of fields) {
    const g = f.group;
    if (!map.has(g)) map.set(g, []);
    map.get(g)!.push(f);
  }
  return map;
}
