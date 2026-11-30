<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAuthTokenRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\PersonalAccessToken;

class AuthTokenController extends Controller
{
    public function store(StoreAuthTokenRequest $request): JsonResponse
    {
        $credentials = $request->validated();
        $user = User::query()->where('email', $credentials['email'])->first();

        if ($user === null || ! Hash::check($credentials['password'], $user->password)) {
            return response()->json(['message' => 'The provided credentials are invalid.'], 401);
        }

        if (! $user->hasAnyRole(['admin', 'staff'])) {
            return response()->json(['message' => 'This account cannot use the attendance scanner.'], 403);
        }

        $token = $user->createToken('attendance-scanner', ['attendance:scan']);

        return response()->json([
            'access_token' => $token->plainTextToken,
            'token_type' => 'Bearer',
            'abilities' => $token->accessToken->abilities,
        ], JsonResponse::HTTP_CREATED);
    }

    public function destroy(Request $request): JsonResponse
    {
        $accessToken = $request->user()?->currentAccessToken();

        if (! $accessToken instanceof PersonalAccessToken) {
            return response()->json(['message' => 'A Sanctum personal access token is required.'], 401);
        }

        $accessToken->delete();

        return response()->json(['message' => 'Token revoked.']);
    }
}
