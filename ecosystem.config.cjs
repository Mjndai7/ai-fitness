module.exports = {
  apps: [
    {
      name: 'sbdc',
      script: './build/bin/server.js',
      instances: 'max',
      exec_mode: 'cluster',
      autorestart: true,
    },
    //   {
    //     name: 'queue',
    //     script: 'node ace jobs:listen',
    //     autorestart: true,
    //   }
    // {
    //   name: 'scheduler',
    //   script: 'node ace scheduler:run',
    //   autorestart: true,
    // },
    // {
    //   name: 'queue',
    //   script: 'node ace queue:listen',
    //   autorestart: true,
    // },
  ],
}
