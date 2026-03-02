import {
  type RouteConfig,
  route,
  index,
  layout,
  prefix,
} from "@react-router/dev/routes";

// export default [
//   index("./home.tsx"),
//   route("about", "./about.tsx"),

//   layout("./auth/layout.tsx", [
//     route("login", "./auth/login.tsx"),
//     route("register", "./auth/register.tsx"),
//   ]),

//   ...prefix("concerts", [
//     index("./concerts/home.tsx"),
//     route(":city", "./concerts/city.tsx"),
//     route("trending", "./concerts/trending.tsx"),
//   ]),
// ] satisfies RouteConfig;

export default [
    route("/teams/:tid", "./team.tsx"),
    route("/dashboard", "./dashboard.tsx", [
        index("./home.tsx"),
        route("/setting", "./setting.tsx")
    ])
] satisfies RouteConfig