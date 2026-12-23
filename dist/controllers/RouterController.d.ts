import type { RouteComponent, RouteRecordRaw } from "vue-router";
export declare function generateStaticRoutes(routerData: any, staticPageComp: RouteComponent): RouteRecordRaw[];
export declare function getStaticRoutes(routerData: any, staticPageComp: RouteComponent): {
    path: string;
    children: RouteRecordRaw[];
}[];
