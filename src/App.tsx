
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, RefreshCw, ExternalLink, ChevronRight, Info, FolderGit2, Copy, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { mockFetch, type ApiListResponse, type ApiDetailResponse, type Project, type ProjectDetail } from "@/lib/mockApi";
import axios from "axios"

function useClipboard() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (text: string, key?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key ?? text);
      setTimeout(() => setCopied(null), 1200);
    } catch {}
  };
  return { copied, copy };
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-zinc-900/70 border-b border-zinc-800">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center gap-3">
          <FolderGit2 className="h-6 w-6" />
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">DevOps Projects</h1>
          <Badge className="ml-auto">Mock Mode</Badge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Hero />
        <ProjectsPanel />
      </main>

      <footer className="border-t border-zinc-800 mt-12">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-zinc-400">
          Built with ❤️ for AWS/DevOps study projects.
        </div>
      </footer>
    </div>
  );
}

function Hero() {
  return (
    <section className="mb-8">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6 shadow-xl"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <h2 className="text-lg sm:text-xl md:text-2xl font-medium">Your DevOps learning portfolio</h2>
            <p className="mt-1 text-sm sm:text-base text-zinc-400">
              Browse all projects or open a project to see more details. API calls are mocked, so you can wire in Cognito later.
            </p>
          </div>
          <a
            className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
            href="https://aws.amazon.com/developer/tools/" target="_blank" rel="noreferrer"
          >
            AWS Tools <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function ProjectsPanel() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const fetchAll = async () => {
    setError(null);
    setLoading(true);
    try {
      //const res = (await mockFetch("/prod/api/v1/projects/list")) as ApiListResponse;
      const res = await axios.get('someUrlprod/api/v1/projects/list', {
      headers: {
        Authorization: 'Bearer someToken'
      }
    })
    console.log(res)
      setProjects(res.data);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return projects;
    return projects.filter((p) => p.name.toLowerCase().includes(term) || p.id.includes(term));
  }, [projects, q]);

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <Input
            className="pl-9"
            placeholder="Search by name or id…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <Button className="gap-2" onClick={fetchAll}>
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-900/40 bg-red-950/40 p-3 text-red-200 text-sm flex items-start gap-2">
          <Info className="h-4 w-4 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <ProjectsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setSelectedId(p.id)} />
          ))}
        </div>
      )}

      <ProjectDialog id={selectedId} onOpenChange={(open) => !open && setSelectedId(null)} />
    </section>
  );
}

function ProjectsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-4 space-y-3">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-9 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { copied, copy } = useClipboard();
  const isCopied = copied === project.id;

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <Card className="hover:border-zinc-700 transition-colors">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-base font-medium">{project.name}</span>
            <Badge>Project</Badge>
          </div>
          <div className="text-xs text-zinc-400 break-all">{project.id}</div>

          <div className="flex gap-2">
            <Button className="flex-1 gap-2" onClick={onOpen}>
              Open <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => copy(project.id, project.id)}
              title="Copy ID"
            >
              {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} ID
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ProjectDialog({ id, onOpenChange }: { id: string | null; onOpenChange: (open: boolean) => void }) {
  const [detail, setDetail] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setDetail(null);
    setError(null);
    setLoading(true);
    mockFetch(`/prod/api/v1/projects/${id}`)
      .then((res) => {
        const d = res as ApiDetailResponse;
        setDetail(d.data);
      })
      .catch((e: any) => setError(e?.message ?? "Failed to load details"))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <Dialog open={!!id} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FolderGit2 className="h-5 w-5" />
            Project details
          </DialogTitle>
        </DialogHeader>

        {loading && (
          <div className="space-y-3">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-24 w-full" />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-lg border border-red-900/40 bg-red-950/40 p-3 text-red-200 text-sm flex items-start gap-2">
            <Info className="h-4 w-4 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {!loading && detail && (
          <div className="space-y-4">
            <div>
              <div className="text-sm text-zinc-400">Name</div>
              <div className="text-base font-medium">{detail.name}</div>
            </div>
            <div>
              <div className="text-sm text-zinc-400">ID</div>
              <code className="text-xs break-all text-zinc-300">{detail.id}</code>
            </div>
            <div>
              <div className="text-sm text-zinc-400">Description</div>
              <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap">
                {detail.description}
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
