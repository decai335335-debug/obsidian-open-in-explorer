const { Plugin, Notice } = require('obsidian');
const { exec } = require('child_process');

class OpenInExplorerPlugin extends Plugin {
	onload() {
		this.addCommand({
			id: 'open-in-explorer',
			name: 'Open current note folder in Explorer',
			hotkeys: [
				{
					modifiers: ['Ctrl', 'Shift'],
					key: 'E'
				}
			],
			callback: () => {
				const file = this.app.workspace.getActiveFile();
				if (!file) {
					new Notice('No active note');
					return;
				}

				const fullPath = this.app.vault.adapter.getFullPath(file.path);
				const dir = fullPath.substring(0, fullPath.lastIndexOf('\\'));

				// Windows: explorer /select,"file" 会直接定位到文件
				if (navigator.platform.indexOf('Win') !== -1) {
					exec('explorer.exe /select,"' + fullPath + '"');
				} else if (navigator.platform.indexOf('Mac') !== -1) {
					exec('open -R "' + fullPath + '"');
				} else {
					exec('xdg-open "' + dir + '"');
				}
			}
		});
	}
}

module.exports = OpenInExplorerPlugin;
