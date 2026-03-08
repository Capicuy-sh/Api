import { jidNormalizedUser } from '@whiskeysockets/baileys'

export default {
    command: ['staff', 'owners', 'mods'],
    category: 'info',
    run: async (client, m, { command, prefix }) => {

        const listOwners = [
            '5491140642242',
            '59169082575',
        ]

        const listMods = [
            '573025414156', 
            '51983564381',
            '5491128065847',
        ]

        const cmd = command.toLowerCase()
        let toShow = []
        let title = ''

        if (cmd === 'owners') {
            toShow = listOwners
            title = '亗 ```DESARROLLADORES```'
        } else if (cmd === 'mods') {
            toShow = listMods
            title = '𑁍 ```MODERADORES```'
        } else {
            toShow = [...listOwners, ...listMods]
            title = '❀ ```STAFF```'
        }

        const contacts = []
        const mentions = []
        let text = `${title}\n\n`

        for (let num of toShow) {
            const jid = num.replace(/\D/g, '') + '@s.whatsapp.net'
            mentions.push(jid)
            
            text += `➩ @${num} ${listOwners.includes(num) ? '(Owner)' : '(Mod)'}\n`

            contacts.push({
                vcard: `BEGIN:VCARD\nVERSION:3.0\nFN:${listOwners.includes(num) ? 'Owner' : 'Moderador'} Alya\nTEL;type=CELL;type=VOICE;waid=${num}:${num}\nEND:VCARD`
            })
        }

        await client.sendMessage(m.chat, {
            contacts: {
                displayName: '```Staff de``` S᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 (S⍴ᥲᥴᥱᥒіgһ𝗍 Tᥱᥲm)',
                contacts: contacts
            }
        }, { quoted: m })

        await client.sendMessage(m.chat, {
            text: text.trim(),
            mentions: mentions
        }, { quoted: m })
    }
}
