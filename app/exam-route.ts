import { DEFAULT_EXAM_ID } from "./exam-registry";

export type RouteSearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function routeParts(level: string, section: string) {
  const isTopikI = level === "TOPIK I" || level === "1";
  const isReading = section === "읽기" || section === "reading";
  return {
    levelParam: isTopikI ? "1" : "2",
    sectionParam: isReading ? "reading" : "listening",
    examLevel: isTopikI ? "TOPIK I" : "TOPIK II",
    examSection: isReading ? "reading" : "listening",
  };
}

export function flowHref(
  path: "start" | "result" | "review",
  examId: string,
  level: string,
  section: string,
) {
  const { levelParam, sectionParam } = routeParts(level, section);
  return `/${path}?level=${levelParam}&section=${sectionParam}&exam=${examId}`;
}

export async function examRouteParams(searchParams: RouteSearchParams) {
  const params = await searchParams;
  return {
    examId: first(params.exam) ?? DEFAULT_EXAM_ID,
    level: first(params.level) === "1" ? "TOPIK I" : "TOPIK II",
    section: first(params.section) === "listening" ? "듣기" : "읽기",
  };
}
