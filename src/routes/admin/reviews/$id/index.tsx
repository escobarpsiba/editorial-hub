import { createFileRoute, notFound } from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ReviewForm } from "@/components/admin/ReviewForm";
import { getReviewById, getFormOptions } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/reviews/$id/")({
  head: () => ({
    meta: [{ title: "Edit Review — Admin" }, { name: "robots", content: "noindex" }],
  }),
  beforeLoad: () => requireAdminAuth(),
  loader: async ({ params }) => {
    const [review, options] = await Promise.all([
      getReviewById(params.id),
      getFormOptions(),
    ]);
    if (!review) throw notFound();
    return { review, options };
  },
  component: EditReview,
  notFoundComponent: () => (
    <AdminLayout title="Review not found">
      <p className="text-slate-500">No review matches that ID.</p>
    </AdminLayout>
  ),
  errorComponent: ({ error }) => (
    <AdminLayout title="Error">
      <p className="text-red-600">{error.message}</p>
    </AdminLayout>
  ),
});

function EditReview() {
  const { review, options } = Route.useLoaderData();
  return (
    <AdminLayout title={`Edit: ${review.title.slice(0, 40)}${review.title.length > 40 ? "…" : ""}`}>
      <ReviewForm review={review} options={options} />
    </AdminLayout>
  );
}
