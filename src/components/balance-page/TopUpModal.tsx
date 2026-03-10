import { Wallet } from "lucide-react"
import { Button } from "../ui/button"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog"
import { Field, FieldGroup } from "../ui/field"
import { Label } from "../ui/label"
import { Input } from "../ui/input"

type Props = {}

export default function TopUpModal({}: Props) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" variant="secondary">
            <Wallet className="size-5"/>
            <span>
              Top-up
            </span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>BALANCE TOP UP</DialogTitle>
          <DialogDescription>
            Add funds to your account securely. Enter an amount to top-up
            your balance and complete the transaction.
          </DialogDescription>
          <form>
            <FieldGroup>
              <Field>
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" name="amount" defaultValue="0" />
              </Field>
              <Field orientation="horizontal">
                <Button type="submit" variant="secondary">Submit</Button>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}