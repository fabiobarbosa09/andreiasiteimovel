import { QuestionnaireWizard } from "@/components/questionnaire-wizard";

type QuestionnairePageProps = {
  params: Promise<{
    token: string;
  }>;
};

export default async function QuestionnairePage({ params }: QuestionnairePageProps) {
  const { token } = await params;

  return (
    <div className="auth-shell">
      <div className="page-stack">
        <header className="page-header">
          <span className="eyebrow">Questionario Pos-Visita</span>
          <h1 className="page-title">Sua percepcao ajuda a melhorar a proxima visita.</h1>
          <p className="page-subtitle">
            Responda em menos de 2 minutos. O feedback e consolidado para a corretora e para o
            proprietario de forma organizada.
          </p>
        </header>

        <QuestionnaireWizard token={token} />
      </div>
    </div>
  );
}
