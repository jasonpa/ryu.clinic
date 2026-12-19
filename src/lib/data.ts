// src/data/*.yml 을 읽는 곳. 영업시간·서비스·프로젝트 목록은 YAML 한 곳만 고치면 사이트 전체에 반영된다.
import { parse } from "yaml";
import hoursRaw from "../data/hours.yml?raw";
import servicesRaw from "../data/services.yml?raw";
import servicesKoRaw from "../data/services_ko.yml?raw";
import projectsRaw from "../data/projects.yml?raw";

export interface OpenHours {
  day: string;
  short: string;
  opens: string;
  closes: string;
  display: string;
  display_short: string;
}
export interface Hours {
  open: OpenHours[];
  closed_rows: { days: string; time: string }[];
  closed_phrase: string;
  closed_parenthetical: string;
}
export interface Service {
  name: string;
  description: string;
  icon: string;
}
export interface Project {
  name: string;
  status?: string;
  description: string;
  tech_stack?: string[];
  demo_url?: string;
  github_url?: string;
  slug: string;
}

export const hours = parse(hoursRaw) as Hours;
export const services = parse(servicesRaw) as Service[];
export const servicesKo = parse(servicesKoRaw) as Service[];
export const projects = parse(projectsRaw) as Project[];
