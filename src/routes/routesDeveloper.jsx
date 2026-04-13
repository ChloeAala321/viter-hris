import { devNavUrl, urlDeveloper } from "../functions/functions-general";

export const routeDeveloper = [
  {
    path: `${devNavUrl}/${urlDeveloper}/`,
    element: (
      <>
        <Roles />
      </>
    ),
  },
];
