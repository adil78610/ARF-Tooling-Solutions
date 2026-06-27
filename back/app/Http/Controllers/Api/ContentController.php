<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Gallery;
use App\Models\Video;
use Illuminate\Support\Facades\Storage; // File delete karne ke liye

class ContentController extends Controller {
    
    public function getGallery() {
        return response()->json(Gallery::orderBy('created_at', 'desc')->get()->map(function($item) {
            return [
                'id' => $item->id,
                'title' => $item->title,
                'src' => asset('storage/' . $item->image_path)
            ];
        }));
    }

    public function getVideos() {
        // Latest videos pehle dikhengi
        return response()->json(Video::orderBy('created_at', 'desc')->get());
    }

    public function storeGallery(Request $request) {
        // Validation zaroori hai bhai
        $request->validate([
            'title' => 'required|string|max:255',
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $path = $request->file('image')->store('gallery', 'public');
        
        $data = Gallery::create([
            'title' => $request->title, 
            'image_path' => $path
        ]);

        return response()->json($data, 201);
    }

    public function storeVideo(Request $request) {
        $request->validate([
            'title' => 'required|string',
            'embed_url' => 'required|url',
        ]);

        $video = Video::create($request->all());
        return response()->json($video, 201);
    }

    // --- DELETE LOGIC ---
    
    public function deleteGallery($id) {
        $item = Gallery::findOrFail($id);
        // Storage se asli file bhi delete karo
        Storage::disk('public')->delete($item->image_path);
        $item->delete();
        
        return response()->json(['message' => 'Image deleted successfully']);
    }

    public function deleteVideo($id) {
        Video::findOrFail($id)->delete();
        return response()->json(['message' => 'Video deleted successfully']);
    }
}