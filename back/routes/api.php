<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\AuthController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/login', [AuthController::class, 'login']);

Route::get('/gallery', [ContentController::class, 'getGallery']);
Route::get('/videos', [ContentController::class, 'getVideos']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/gallery/create', [ContentController::class, 'storeGallery']);
    Route::delete('/gallery/{id}', [ContentController::class, 'deleteGallery']);
    Route::post('/videos/create', [ContentController::class, 'storeVideo']);
    Route::delete('/videos/{id}', [ContentController::class, 'deleteVideo']);
});
