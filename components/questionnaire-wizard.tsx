"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { surveyQuestions } from "@/data/mock-data";

type QuestionnaireWizardProps = {
  token: string;
};

type Responses = Record<string, string>;

export function QuestionnaireWizard({ token }: QuestionnaireWizardProps) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [responses, setResponses] = useState<Responses>({});

  const currentQuestion = surveyQuestions[stepIndex];
  const isLastStep = stepIndex === surveyQuestions.length - 1;
  const currentValue = responses[currentQuestion.key] ?? "";

  const answeredCount = useMemo(
    () => surveyQuestions.filter((question) => Boolean(responses[question.key])).length,
    [responses],
  );

  function updateResponse(value: string) {
    setResponses((current) => ({
      ...current,
      [currentQuestion.key]: value,
    }));
  }

  function nextStep() {
    if (!currentValue && currentQuestion.kind !== "textarea") {
      return;
    }

    if (isLastStep) {
      router.push(`/questionario/${token}/enviado`);
      return;
    }

    setStepIndex((current) => current + 1);
  }

  return (
    <div className="question-layout">
      <div className="progress-track" aria-hidden="true">
        {surveyQuestions.map((question, index) => (
          <span
            key={question.key}
            className={index <= stepIndex || Boolean(responses[question.key]) ? "is-active" : ""}
          />
        ))}
      </div>

      <div className="question-card glass-panel border-gradient">
        <div className="info-pair">
          <span className="label">
            Etapa {stepIndex + 1} de {surveyQuestions.length}
          </span>
          <h2>{currentQuestion.title}</h2>
          <p className="microcopy">
            {answeredCount} respostas registradas ate aqui. Leva menos de 2 minutos.
          </p>
        </div>

        <div className="question-options" style={{ marginTop: 22 }}>
          {currentQuestion.kind === "rating" ? (
            <div className="rating-grid">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  className={`rating-button ${currentValue === String(value) ? "is-selected" : ""}`}
                  onClick={() => updateResponse(String(value))}
                  type="button"
                >
                  <strong>{value}</strong>
                  <div className="microcopy">estrelas</div>
                </button>
              ))}
            </div>
          ) : null}

          {currentQuestion.kind === "choice" ? (
            <>
              {currentQuestion.options?.map((option) => (
                <button
                  key={option}
                  className={`choice-button ${currentValue === option ? "is-selected" : ""}`}
                  onClick={() => updateResponse(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </>
          ) : null}

          {currentQuestion.kind === "textarea" ? (
            <label className="field" htmlFor="comentarios">
              <span className="label">Comentarios</span>
              <textarea
                className="textarea"
                id="comentarios"
                name="comentarios"
                onChange={(event) => updateResponse(event.target.value)}
                placeholder="Conte o que aumentou ou diminuiu seu interesse..."
                value={currentValue}
              />
            </label>
          ) : null}
        </div>
      </div>

      <div className="question-actions">
        <button
          className="secondary-button"
          disabled={stepIndex === 0}
          onClick={() => setStepIndex((current) => Math.max(0, current - 1))}
          type="button"
        >
          Voltar
        </button>

        <button className="primary-button" onClick={nextStep} type="button">
          {isLastStep ? "Enviar Avaliacao" : "Continuar"}
        </button>
      </div>
    </div>
  );
}
