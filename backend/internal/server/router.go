package server

import (
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"voc-app/backend/internal/server/handler"
)

func NewRouter(db *gorm.DB) *gin.Engine {
	router := gin.New()
	router.Use(gin.Logger(), gin.Recovery())

	healthHandler := handler.NewHealthHandler(db)

	router.GET("/health", healthHandler.Get)

	return router
}
