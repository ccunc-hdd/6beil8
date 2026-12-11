// remoteEntry.js for workbench_389492013659197440@v1.0.0
const get = async (module) => {
    if (module === './Page') {
        const m = await import('./page.js');
        return () => m.default || m;
    }
    throw new Error('Module ' + module + ' not found');
};
const init = () => {};
export { get, init };