import { getTaskTemplates } from "@/data/catalog-queries";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getWorkspaceUser } from "@/features/workspaces/session";
import { getWeddingWorkspace } from "@/features/workspaces/actions";
import { getWorkspaceMembers } from "@/features/members/actions";
import { TaskDashboard } from "@/features/checklist/components/task-dashboard";
import {
  getWeddingTasks,
  getCeremonyOptions,
} from "@/features/checklist/actions";

interface TasksPageProps {
  params: Promise<{ weddingId: string }>;
  searchParams?: Promise<{ view?: string; taskId?: string }>;
}

async function TasksPageContent({ params, searchParams }: TasksPageProps) {
  const { weddingId } = await params;
  const search = searchParams ? await searchParams : {};
  const initialViewMode = search?.view === "my_tasks" ? "my_tasks" : "all";

  const user = await getWorkspaceUser(weddingId);

  if (!user && weddingId !== "demo") {
    redirect(`/login?redirectTo=/workspace/${weddingId}/tasks`);
  }

  const { workspace, role } = await getWeddingWorkspace(weddingId);

  if (!workspace || !role) {
    notFound();
  }

  const [tasks, ceremonyOptions, members, templates] = await Promise.all([
    getWeddingTasks(weddingId),
    getCeremonyOptions(weddingId),
    getWorkspaceMembers(weddingId),
    getTaskTemplates(weddingId === "demo"),
  ]);

  const effectiveUserId = user?.id || (weddingId === "demo" ? "demo-u1" : null);

  return (
    <div className="container mx-auto max-w-7xl p-6 lg:p-8">
      <TaskDashboard
        templates={templates}
        weddingId={workspace.id}
        initialTasks={tasks}
        ceremonyOptions={ceremonyOptions}
        userRole={role}
        currentUserId={effectiveUserId}
        members={members}
        initialViewMode={initialViewMode}
        workspaceName={workspace.coupleNames}
      />
    </div>
  );
}

function TasksPageSkeleton() {
  return (
    <div className="container mx-auto max-w-7xl animate-pulse space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-muted h-32 rounded-2xl" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-muted h-28 rounded-xl" />
        ))}
      </div>
      <div className="bg-muted h-20 rounded-xl" />
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-muted h-20 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default function TasksPage({ params, searchParams }: TasksPageProps) {
  return (
    <Suspense fallback={<TasksPageSkeleton />}>
      <TasksPageContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
