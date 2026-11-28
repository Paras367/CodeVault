#!/usr/bin/env python3
"""CVX-PY-008 | Typer CLI template."""
from __future__ import annotations
from pathlib import Path
import typer
from rich.console import Console
from rich.table import Table
from rich.progress import track

app = typer.Typer(help="CyberVex CLI template", no_args_is_help=True)
console = Console()

@app.command()
def greet(name: str, times: int = typer.Option(1, "--times", "-t", min=1, max=10)) -> None:
    """Say namaste."""
    for _ in range(times):
        console.print(f"[bold orange1]Namaste[/], {name}!")

@app.command()
def files(folder: Path = typer.Argument(Path("."), exists=True, file_okay=False), ext: str = ".py") -> None:
    """List files by extension with sizes."""
    items = [p for p in folder.rglob(f"*{ext}") if p.is_file()]
    table = Table("File", "KB")
    for p in track(items, description="Scanning"):
        table.add_row(str(p.relative_to(folder)), f"{p.stat().st_size/1024:.1f}")
    console.print(table)
    if not items:
        raise typer.Exit(code=1)

if __name__ == "__main__":
    app()
