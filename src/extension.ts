import * as vscode from 'vscode';

class TodoItem extends vscode.TreeItem {
	constructor(
		public readonly uri: vscode.Uri,
		public readonly line: number,
		public readonly startCol: number,
		public readonly message: string,
		public readonly prefix: 'TODO' | 'FIXME'

	) {
		super(`${prefix}: ${message}`, vscode.TreeItemCollapsibleState.None);
		this.description = `Ln ${line + 1}`;
		this.iconPath = new vscode.ThemeIcon(prefix === 'FIXME' ? 'bug' : 'checklist');
		this.command = {
			command: 'todoNavigator.openAtLocation',
			title: 'Open',
			arguments: [this]
		};
		this.tooltip = `${prefix}: ${message}\n${uri.fsPath}:${line + 1}`;
		
	}
}


export function activate(context: vscode.ExtensionContext) {


	console.log('Congratulations, your extension "todo-navigator" is now active!');


	const disposable = vscode.commands.registerCommand('todo-navigator.helloWorld', () => {

		vscode.window.showInformationMessage('Hello World from todo-navigator!');
	});

	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
