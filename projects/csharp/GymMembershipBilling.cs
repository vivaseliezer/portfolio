using System;
using System.Collections.Generic;
using System.Linq;

namespace OrlandoVivas.CSharpLab
{
    public enum MembershipTier { Basic = 35, Pro = 59, Vip = 89 }

    public class GymMember
    {
        public int MemberId { get; init; }
        public string FullName { get; init; } = "";
        public MembershipTier Tier { get; set; }
        public int MonthlyCheckIns { get; private set; }
        public bool BalancePaid { get; set; } = true;

        public decimal MonthlyFee => (decimal)(int)Tier;
        public void RecordCheckIn() => MonthlyCheckIns++;
    }

    public class GymMembershipBilling
    {
        private readonly List<GymMember> _members = new();
        private int _nextId = 1001;

        public GymMember Enroll(string name, MembershipTier tier, bool paid = true)
        {
            var m = new GymMember { MemberId = _nextId++, FullName = name.Trim(), Tier = tier, BalancePaid = paid };
            _members.Add(m);
            return m;
        }

        public decimal MonthlyRecurringRevenue() => _members.Sum(m => m.MonthlyFee);
        public IEnumerable<GymMember> GetOverdueAccounts() => _members.Where(m => !m.BalancePaid);

        public static void RunDemo()
        {
            var gym = new GymMembershipBilling();
            var m1 = gym.Enroll("Orlando Vivas", MembershipTier.Vip, paid: true);
            var m2 = gym.Enroll("Maya Torres", MembershipTier.Pro, paid: true);
            var m3 = gym.Enroll("Jordan Brooks", MembershipTier.Basic, paid: false);
            m1.RecordCheckIn();
            m1.RecordCheckIn();
            m2.RecordCheckIn();

            Console.WriteLine($"[Gym] Members: 3 | MRR: ${gym.MonthlyRecurringRevenue():F2} | Overdue: {gym.GetOverdueAccounts().Count()} ({m3.FullName})");
        }
    }
}
