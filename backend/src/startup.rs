use axum::{routing::get, Json, Router};
use serde_json::json;
use sqlx::PgPool;
use tower_http::cors::{Any, CorsLayer};
use tower_http::trace::TraceLayer;

use crate::config::Config;

#[derive(Clone)]
pub struct AppState {
    pub db: PgPool,
    pub config: Config,
}

async fn health_check() -> Json<serde_json::Value> {
    Json(json!({
        "status": "ok",
        "timestamp": chrono::Utc::now().to_rfc3339()
    }))
}

pub fn create_router(state: AppState) -> Router {
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let api_routes = Router::new()
        .nest("/auth", crate::auth::routes())
        .nest("/positions", crate::positions::routes())
        .nest("/candidates", crate::candidates::routes())
        .nest("/applications", crate::pipeline::application_routes())
        .nest("/pipeline", crate::pipeline::pipeline_routes())
        .nest("/dashboard", crate::dashboard::routes())
        .nest("/users", crate::auth::admin_routes());

    Router::new()
        .route("/api/health", get(health_check))
        .nest("/api", api_routes)
        .with_state(state)
        .layer(cors)
        .layer(TraceLayer::new_for_http())
}
