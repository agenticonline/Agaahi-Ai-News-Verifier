# Agaahi Flutter Integration Guide

Agaahi is a backend-driven agentic system. The Flutter app should act as a "thin client" that visualizes the outputs of the 6-agent autonomous workflow.

## 1. Authentication Plan

The backend uses Firebase Auth tokens. In Flutter:
1. Use `firebase_auth` package.
2. Get the ID Token: `String? token = await FirebaseAuth.instance.currentUser?.getIdToken();`
3. Send this token in the `Authorization: Bearer <token>` header for all API calls.

## 2. API Client (Example)

```dart
class AgaahiClient {
  final String baseUrl = "https://your-agaahi-api.com/api";
  
  Future<Map<String, dynamic>> verifyContent(String content, String type) async {
    final response = await http.post(
      Uri.parse("$baseUrl/verify"),
      headers: {"Content-Type": "application/json"},
      body: jsonEncode({"content": content, "inputType": type}),
    );
    return jsonDecode(response.body);
  }

  Future<List<dynamic>> getNews() async {
    final response = await http.get(Uri.parse("$baseUrl/news"));
    return jsonDecode(response.body);
  }
}
```

## 3. UI Implementation Specs

### Tab Bar
Use `PersistentTabView` or a custom `Row` with 5 `IconButton`s.
- **Home**: Fetches `/api/news`.
- **Verify**: The (+) button. Opens a `ModalBottomSheet` for Text/URL/Image input.
- **Admin**: Only show if `user.role == 'admin'`. Displays system health stats.

### Verification Flow (UX)
1. **Input Phase**: User enters text.
2. **Polling/Progress Phase**: Show a custom painter or Lottie animation with the transition steps provided in the API response traces.
3. **Result Phase**: Use a `CustomPaint` for the Radial Trust Score and `ListView.builder` for the agent traces.

## 4. Key Endpoints

- `GET /api/health`: System heartbeat.
- `GET /api/news`: Real-time verified news feed.
- `POST /api/verify`: Triggers the autonomous agentic workflow.

## 5. Security Note

All AI logic (Antigravity Orchestration) remains server-side. The Flutter app must NOT call Gemini or internal tools directly to prevent API key exposure.
