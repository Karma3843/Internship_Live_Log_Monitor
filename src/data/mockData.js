export const SERVICES=['Auth Service','Payment Service','User Service','Notification Service','Inventory Service','API Gateway'];
export const LEVELS=['INFO', 'WARNING',"ERROR"]

export const generateLog = () => ({
    id: Math.random(). toString(36).substr(2,9),
    timestamp: new Date().toISOString().replace('T', ' ').split('.'[0]),
    level: LEVELS[Math.floor(Math.random() * LEVELS.length)],
    service: SERVICES[Math.floor(Math.random() * SERVICES.length)],
    message: `System event triggered in ${LEVELS[Math.floor(Math.random() * LEVELS.length)]} message from ${SERVICES[Math.floor(Math.random() * SERVICES.length)]}`
});