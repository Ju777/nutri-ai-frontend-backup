import React from "react";
import { getAnswerFromAI } from "../../../utils/functions/functionsForAIManagement";

const TestsManagement = () => {
  return (
    <>
      <div className="page-title-container">
        <h1>Zone de test</h1>
      </div>

      <div>
        {" "}
        Test de ai-api
        <button onClick={() => getAnswerFromAI()}>GO</button>
      </div>
    </>
  );
};

export default TestsManagement;
