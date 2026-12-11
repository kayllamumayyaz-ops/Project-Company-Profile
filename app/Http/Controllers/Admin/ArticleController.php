<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    public function index()
    {
        $articles = Article::orderByDesc('published_at')->get();
        return view('admin.articles.index', compact('articles'));
    }

    public function create()
    {
        return view('admin.articles.form', ['article' => new Article()]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'min:5', 'max:220'],
            'category' => ['required', 'string', 'max:80'],
            'author' => ['required', 'string', 'max:100'],
            'summary' => ['required', 'min:15'],
            'content' => ['required', 'min:30'],
            'published_at' => ['required', 'date'],
            'status' => ['required', 'in:published,draft'],
            'image' => ['nullable', 'string'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = Str::slug($validated['title']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['image'] = '/images/uploads/' . $filename;
        } elseif (empty($validated['image'])) {
            return back()->withInput()->withErrors(['image_file' => 'Gambar sampul artikel wajib diunggah atau dipilih.']);
        }

        $validated['slug'] = Str::slug($validated['title']) . '-' . substr((string) time(), -4);
        unset($validated['image_file']);

        Article::create($validated);

        return redirect()->route('admin.articles.index')->with('success', 'Artikel berhasil ditambahkan.');
    }

    public function edit(Article $article)
    {
        return view('admin.articles.form', compact('article'));
    }

    public function update(Request $request, Article $article)
    {
        $validated = $request->validate([
            'title' => ['required', 'min:5', 'max:220'],
            'category' => ['required', 'string', 'max:80'],
            'author' => ['required', 'string', 'max:100'],
            'summary' => ['required', 'min:15'],
            'content' => ['required', 'min:30'],
            'published_at' => ['required', 'date'],
            'status' => ['required', 'in:published,draft'],
            'image' => ['nullable', 'string'],
            'image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = Str::slug($validated['title']) . '-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/uploads'), $filename);
            $validated['image'] = '/images/uploads/' . $filename;
        }

        unset($validated['image_file']);
        $article->update($validated);

        return redirect()->route('admin.articles.index')->with('success', 'Artikel berhasil diperbarui.');
    }

    public function destroy(Article $article)
    {
        $article->delete();
        return redirect()->route('admin.articles.index')->with('success', 'Artikel berhasil dihapus.');
    }
}
