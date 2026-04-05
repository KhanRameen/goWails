package main

import (
	"context"
	"fmt"
)

// App struct
type App struct {
	ctx   context.Context
	tasks []Task
}

type Task struct {
	ID int `json:"id"`
	Title string `json:"text"`
}


// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

func (a *App) AddTask(text string) []Task {
	task := Task{
		ID: len(a.tasks)+1,
		Title: text,
	}
	a.tasks=append(a.tasks, task)
	return 	a.tasks
}

func (a *App) GetTask() []Task{
	return a.tasks
}

func (a *App) DeleteTask(id int) []Task {
	var updated []Task
	for _, t :=	 range a.tasks {
		if t.ID !=id {
			updated = append(updated, t)
		}
	}
	a.tasks = updated
	return a.tasks
}