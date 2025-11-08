'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "Blog 1", content: "This is my first blog post." },
    { id: 2, title: "Blog 2", content: "This is another blog example." },
  ]);

  const [newBlog, setNewBlog] = useState({ title: "", content: "" });
  const [editBlog, setEditBlog] = useState(null);

  const handleAddBlog = () => {
    if (!newBlog.title.trim() || !newBlog.content.trim()) return;
    const newEntry = { id: Date.now(), title: newBlog.title, content: newBlog.content };
    setBlogs([...blogs, newEntry]);
    setNewBlog({ title: "", content: "" });
  };

  const handleUpdateBlog = () => {
    if (!editBlog) return;
    setBlogs(blogs.map(b => (b.id === editBlog.id ? editBlog : b)));
    setEditBlog(null);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this blog?");
    if (confirmDelete) {
      setBlogs(blogs.filter(blog => blog.id !== id));
    }
  };

  return (
    <div className="p-6 bg-orange-300 from-yellow-200 to-orange-300 min-h-screen">
      {/* Add Blog Button */}
      <Dialog>
        <DialogTrigger asChild>
          <Button className="mb-4 bg-black text-white">Add Blog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add a New Blog</DialogTitle>
          </DialogHeader>
          <Input
            placeholder="Enter Blog Title"
            className="mt-2"
            value={newBlog.title}
            onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
          />
          <Textarea
            placeholder="Enter Blog Content"
            className="mt-2"
            value={newBlog.content}
            onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
          />
          <DialogFooter>
            <Button onClick={handleAddBlog}>Add</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {blogs.map(blog => (
          <Card key={blog.id} className="p-3 shadow-md bg-white rounded-xl">
            <CardHeader>
              <CardTitle>{blog.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{blog.content.slice(0, 80)}...</p>

              <div className="flex gap-2 mt-3">
                {/* Edit Dialog */}
                <Dialog open={editBlog?.id === blog.id} onOpenChange={(open) => !open && setEditBlog(null)}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      onClick={() => setEditBlog(blog)}
                    >
                      Edit
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Edit Blog</DialogTitle>
                    </DialogHeader>
                    <Input
                      value={editBlog?.title || ""}
                      onChange={(e) => setEditBlog({ ...editBlog, title: e.target.value })}
                      placeholder="Edit Title"
                    />
                    <Textarea
                      value={editBlog?.content || ""}
                      onChange={(e) => setEditBlog({ ...editBlog, content: e.target.value })}
                      placeholder="Edit Content"
                    />
                    <DialogFooter>
                      <Button onClick={handleUpdateBlog}>Update</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Button
                  variant="destructive"
                  onClick={() => handleDelete(blog.id)}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
