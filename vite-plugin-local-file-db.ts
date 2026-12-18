import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

/**
 * Vite middleware that reads and writes clinic data directly to ./data/*.json
 * when running locally on the clinic PC (`npm run dev`).
 */
export function localFileDbPlugin(): Plugin {
  const dataDir = path.resolve(process.cwd(), 'data');
  const storeFile = path.join(dataDir, 'clinic-store.json');
  const appointmentsFile = path.join(dataDir, 'appointments.json');

  const ensureDir = () => {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
  };

  return {
    name: 'healton-local-file-db',
    configureServer(server) {
      server.middlewares.use('/api/local-db', (req, res, next) => {
        ensureDir();
        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        if (req.method === 'GET') {
          try {
            const hasStore = fs.existsSync(storeFile);
            const hasAppointments = fs.existsSync(appointmentsFile);
            if (!hasStore && !hasAppointments) {
              res.statusCode = 200;
              res.end(JSON.stringify({ available: true, exists: false }));
              return;
            }
            const storeData = hasStore
              ? JSON.parse(fs.readFileSync(storeFile, 'utf-8'))
              : {};
            const appointments = hasAppointments
              ? JSON.parse(fs.readFileSync(appointmentsFile, 'utf-8'))
              : storeData.appointments ?? [];
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                available: true,
                exists: true,
                data: {
                  ...storeData,
                  appointments: Array.isArray(appointments) ? appointments : [],
                },
              })
            );
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ available: true, error: String(err) }));
          }
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk.toString();
          });
          req.on('end', () => {
            try {
              const payload = JSON.parse(body || '{}');
              const { appointments = [], ...rest } = payload;
              fs.writeFileSync(
                appointmentsFile,
                JSON.stringify(appointments, null, 2),
                'utf-8'
              );
              fs.writeFileSync(
                storeFile,
                JSON.stringify(
                  {
                    ...rest,
                    updatedAt: new Date().toISOString(),
                  },
                  null,
                  2
                ),
                'utf-8'
              );
              res.statusCode = 200;
              res.end(JSON.stringify({ ok: true, savedAt: new Date().toISOString() }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false, error: String(err) }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}
