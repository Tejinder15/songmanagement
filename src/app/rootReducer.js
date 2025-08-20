import { combineReducers } from "redux";

import fullPageLoaderReducer from "../features/FullPageLoader/FullPageLoaderSlice";
import loginSliceReducer from "../features/login/LoginSlice";
import pendingStepsReducer from "../features/PendingSteps/PendingStepsSlice";
import sidebarReducer from "../features/sidebar/sidebarSlice";

export default combineReducers({
  loginSlice: loginSliceReducer,
  fullPageLoaderSlice: fullPageLoaderReducer,
  pendingStepsSlice: pendingStepsReducer,
  sidebarSlice: sidebarReducer,
});
